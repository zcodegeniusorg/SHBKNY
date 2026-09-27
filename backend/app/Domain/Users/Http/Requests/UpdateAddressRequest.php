<?php

namespace App\Domain\Users\Http\Requests;

use App\Domain\Users\Models\UserAddress;

class UpdateAddressRequest extends StoreAddressRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function address(): UserAddress
    {
        return $this->route('address');
    }
}
