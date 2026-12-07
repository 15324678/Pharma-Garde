<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaUser extends Model
{
    protected $table = 'pma__users';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
