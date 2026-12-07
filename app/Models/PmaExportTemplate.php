<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaExportTemplate extends Model
{
    protected $table = 'pma__export_templates';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
