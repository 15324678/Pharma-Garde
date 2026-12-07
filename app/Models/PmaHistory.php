<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaHistory extends Model
{
    protected $table = 'pma__history';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
