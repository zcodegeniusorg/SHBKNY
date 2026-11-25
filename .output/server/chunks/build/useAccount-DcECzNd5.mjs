import { m as mapFetchError, S as ShkHttpError } from './http-CY3k4che.mjs';
import { u as useAccountStore } from './account-1sZ5XmU8.mjs';

//#region app/composables/useAccount.ts
function fieldErrors(error, field) {
	return (error instanceof ShkHttpError ? error : mapFetchError(error)).details[field] ?? [];
}
/**
* Thin wrapper over the account store plus helpers for turning backend
* errors into displayable field/alert messages.
*/
function useAccount() {
	const store = useAccountStore();
	return {
		store,
		profile: store.profile,
		addresses: store.addresses,
		fieldErrors,
		toError: mapFetchError
	};
}

export { useAccount as u };
//# sourceMappingURL=useAccount-DcECzNd5.mjs.map
