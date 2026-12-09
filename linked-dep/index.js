// `axios` is not a dependency of this package: it resolves from the app's node_modules,
// walking up from this package's real path (the target of the junction npm creates).
export { default as axios } from 'axios'
