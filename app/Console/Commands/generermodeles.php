<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

class GenererModeles extends Command
{
    protected $signature = 'modeles:generer';

    protected $description = 'Génère les modèles à partir de la base';

    public function handle()
    {
        $ignore = ['migrations', 'sessions', 'cache', 'cache_locks', 'jobs',
            'job_batches', 'failed_jobs', 'password_reset_tokens', 'users'];

        $infos = [];
        $proprio = [];

        foreach (Schema::getTables() as $t) {
            $nom = $t['name'];
            if (in_array($nom, $ignore)) {
                continue;
            }

            $pk = [];
            foreach (Schema::getIndexes($nom) as $index) {
                if ($index['primary']) {
                    $pk = $index['columns'];
                }
            }

            $infos[$nom] = [
                'classe' => Str::studly(Str::singular($nom)),
                'pk' => $pk,
                'colonnes' => Schema::getColumnListing($nom),
                'relations' => [],
            ];

            if (count($pk) === 1) {
                $proprio[$pk[0]] = $nom;
            }
        }

        foreach ($infos as $nom => $info) {
            foreach ($info['colonnes'] as $col) {
                if (! isset($proprio[$col]) || $proprio[$col] === $nom) {
                    continue;
                }
                $parent = $proprio[$col];
                $classeParent = $infos[$parent]['classe'];

                $infos[$nom]['relations'][] = [
                    'nom' => Str::camel($classeParent),
                    'type' => 'belongsTo',
                    'classe' => $classeParent,
                    'cle' => $col,
                ];
                $infos[$parent]['relations'][] = [
                    'nom' => Str::camel(Str::plural($info['classe'])),
                    'type' => 'hasMany',
                    'classe' => $info['classe'],
                    'cle' => $col,
                ];
            }
        }

        foreach ($infos as $nom => $info) {
            $l = [
                '<?php',
                '',
                'namespace App\Models;',
                '',
                'use Illuminate\Database\Eloquent\Model;',
                '',
                'class '.$info['classe'].' extends Model',
                '{',
                "    protected \$table = '".$nom."';",
            ];

            if (count($info['pk']) === 1) {
                $l[] = "    protected \$primaryKey = '".$info['pk'][0]."';";
            } else {
                $l[] = '    protected $primaryKey = null;';
                $l[] = '    public $incrementing = false;';
            }

            $l[] = '    public $timestamps = false;';
            $l[] = '    protected $guarded = [];';

            foreach ($info['relations'] as $r) {
                $l[] = '';
                $l[] = '    public function '.$r['nom'].'()';
                $l[] = '    {';
                $l[] = '        return $this->'.$r['type'].'('.$r['classe']."::class, '".$r['cle']."', '".$r['cle']."');";
                $l[] = '    }';
            }

            $l[] = '}';
            $l[] = '';

            file_put_contents(app_path('Models/'.$info['classe'].'.php'), implode("\n", $l));
            $this->info($info['classe'].' ('.$nom.') clé : '.implode(',', $info['pk']));
        }

        return self::SUCCESS;
    }
}