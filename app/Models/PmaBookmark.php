<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaBookmark extends Model
{
    protected $table = 'pma__bookmark';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
