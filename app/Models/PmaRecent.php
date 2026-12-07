<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaRecent extends Model
{
    protected $table = 'pma__recent';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
