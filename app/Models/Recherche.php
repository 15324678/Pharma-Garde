<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Recherche extends Model
{
    protected $table = 'recherche';
    protected $primaryKey = 'id_recherche';
    public $timestamps = false;
    protected $guarded = [];
}
