<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MouvementStock extends Model
{
    protected $table = 'mouvement_stocks';
    protected $primaryKey = 'id_movementu';
    public $timestamps = false;
    protected $guarded = [];
}
