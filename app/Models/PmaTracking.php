<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaTracking extends Model
{
    protected $table = 'pma__tracking';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
