<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaTableCoord extends Model
{
    protected $table = 'pma__table_coords';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
