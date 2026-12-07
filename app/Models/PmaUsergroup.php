<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaUsergroup extends Model
{
    protected $table = 'pma__usergroups';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
