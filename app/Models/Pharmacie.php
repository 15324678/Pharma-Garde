<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pharmacie extends Model
{
    protected $table = 'pharmacie';
    protected $primaryKey = 'id_phamacie';
    public $timestamps = false;
    protected $guarded = [];
}
