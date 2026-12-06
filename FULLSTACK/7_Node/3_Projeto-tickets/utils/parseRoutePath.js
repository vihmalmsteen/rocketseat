export function parseRoutePath(path) {
	const routeParametersRegexp = /:([a-zA-Z]+)/g
	const params = path.replaceAll(routeParametersRegexp, "(?<$1>[a-z0-9-_]+)")
	const pathRegex = new RegExp(`^${params}(?<query>\\?(.*))?$`)
	return pathRegex
}

// products/:id?status=closed