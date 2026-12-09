# Vite: linked dependency bundles shared modules twice (Windows, lowercase drive letter)

On Windows, `vite build` started from a working directory spelled with a lowercase drive letter
(`c:\...`, as VS Code's integrated terminal does) bundles `axios` twice: once for `src/main.js`
and once for `linked-dep`, a `file:` dependency that npm installs as a junction.

```sh
npm install
node repro.mjs
```

`repro.mjs` builds the project from the same directory spelled both ways, counts the copies of
`axios` in the bundle and runs it with Node. With `vite@8.4.2`:

```text
vite 8.4.2, axios 1.22.0, node v24.24.0
node_modules/linked-dep -> C:\Users\me\Vite-8.4.2-Issue\linked-dep
cwd c:\Users\me\Vite-8.4.2-Issue: 2 copies of axios (306.10 kB), same instance: false
cwd C:\Users\me\Vite-8.4.2-Issue: 1 copy of axios (151.64 kB), same instance: true
```

Expected: one copy of `axios` and `same instance: true` for both spellings.

To build by hand, use `cmd.exe`, which keeps the lowercase drive letter (PowerShell's `cd`
changes it to uppercase, and the bug does not show):

```bat
cd /d c:\Users\me\
npx vite build
:: dist/assets/index-*.js  306.09 kB   (151.64 kB from C:\Users\me\Vite-8.4.2-Issue)
```
