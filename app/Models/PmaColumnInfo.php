<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaColumnInfo extends Model
{
    protected $table = 'pma__column_info';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
