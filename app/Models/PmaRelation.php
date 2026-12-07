<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaRelation extends Model
{
    protected $table = 'pma__relation';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
