<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaFavorite extends Model
{
    protected $table = 'pma__favorite';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
