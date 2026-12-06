export function parseRoutePath(path) {
    
    // pegando tudo depois dos dois-pontos do param da rota (id)
    const routesParamsRegexp = /:(.*)/g      /* /:([a-aA-Z]+)/g */

    const params = path.replaceAll(routesParamsRegexp, "(?<$1>[a-z0-9-_]+)")
    
    const pathRegexp = new RegExp(params)
    
    console.log('rota\n',pathRegexp)

    return pathRegexp
}