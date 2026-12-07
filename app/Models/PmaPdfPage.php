<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PmaPdfPage extends Model
{
    protected $table = 'pma__pdf_pages';
    protected $primaryKey = null;
    public $incrementing = false;
    public $timestamps = false;
    protected $guarded = [];
}
