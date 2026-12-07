<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaSavedsearch extends Model
{
    protected $table = 'pma__savedsearches';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
