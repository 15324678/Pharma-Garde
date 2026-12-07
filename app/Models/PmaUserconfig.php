<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaUserconfig extends Model
{
    protected $table = 'pma__userconfig';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
