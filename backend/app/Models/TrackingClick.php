<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TrackingClick extends Model
{
    /**
     * `$guarded` لا `$fillable` عمدًا: كل الأعمدة تُملأ من `TrackingController`
     * (خادم) لا من `Request::input`، فالقائمة مقفولة على `id` + `timestamps`.
     *
     * كان الموديل فارغًا ⇒ `create()` يرمي `MassAssignmentException` ⇒ **كل**
     * طلب على `/track/{code}` كان يرجع 500 قبل أي تحويل أو كوكي ⇒ دورة 5.4
     * كانت مكسورة عند أوّل خطوة.
     */
    protected $guarded = ['id'];

    public function trackingLink(): BelongsTo
    {
        return $this->belongsTo(TrackingLink::class);
    }
}
