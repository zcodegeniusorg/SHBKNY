import { m as mapFetchError, S as ShkHttpError } from './http-CY3k4che.mjs';
import { u as useAuthStore } from './auth-xTqoD1xO.mjs';

//#region app/composables/useAuth.ts
function fieldErrors(error, field) {
	return (error instanceof ShkHttpError ? error : mapFetchError(error)).details[field] ?? [];
}
/**
* Thin wrapper over the auth store plus helpers for turning backend errors
* into displayable field/alert messages.
*/
function useAuth() {
	const store = useAuthStore();
	return {
		store,
		user: store.user,
		token: store.token,
		isAuthenticated: store.isAuthenticated,
		pendingPurpose: store.pendingPurpose,
		pendingContact: store.pendingContact,
		fieldErrors,
		toError: mapFetchError
	};
}

export { useAuth as u };
//# sourceMappingURL=useAuth-Bhaa6zdE.mjs.map
