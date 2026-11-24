<?php

namespace App\Domain\Stores\Support;

use App\Domain\Stores\Services\StoreStorage;
use App\Models\Store;
use Illuminate\Http\Request;

/**
 * رفع/حذف صور بانرات صفحة المتجر (عروض + هدية) — منطق موحد يتشاركه
 * التاجر (MyStoreController) والأدمن (AdminStoreController) حتى يبقى
 * سلوك «استبدال الصورة = حذف القديمة» واحدًا في اللوحتين.
 */
final class StoreBannerImages
{
    /**
     * يحوّل الملف المرفوع في `fileKey` إلى مسار تخزين في الـcolumn المقابل
     * (مع حذف الملف القديم عند الاستبدال) ويحذف الصورة عند طلب الصرّاح
     * `fileKey_remove`، ثم يُنظّف حقول الاستقبال من `$data` حتى لا تمرّ
     * إلى `Store::update`.
     */
    public static function apply(
        Request $request,
        Store $store,
        StoreStorage $storage,
        array &$data,
        string $fileKey,
        string $columnPath,
    ): void {
        if ($request->hasFile($fileKey)) {
            $data[$columnPath] = $storage->store($request->file($fileKey));

            if ($store->{$columnPath} !== null) {
                $storage->delete($store->{$columnPath});
            }
        } elseif ($request->boolean($fileKey.'_remove') && $store->{$columnPath} !== null) {
            $storage->delete($store->{$columnPath});

            $data[$columnPath] = null;
        }

        unset($data[$fileKey], $data[$fileKey.'_remove']);
    }
}
