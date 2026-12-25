import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { folder, inspectCertificates } from './certificate-files.js';

const ID = 'virtual:certificates';
const TYPES = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  pdf: 'application/pdf',
};

/** The usable files, each with a safe web address made from its contents. */
function readFiles() {
  return inspectCertificates().usable.map((name) => {
    const data = readFileSync(folder + name);
    const extension = name.split('.').pop().toLowerCase();
    const hash = createHash('sha256').update(data).digest('hex').slice(0, 12);
    return { name, data, type: TYPES[extension], path: `assets/certificate-${hash}.${extension}` };
  });
}

/**
 * Vite plugin: `import files from 'virtual:certificates'` lists everything in
 * the certificates folder. File names may contain any character, such as "C#".
 */
export function certificatesFolder() {
  let building = false;
  return {
    name: 'certificates-folder',
    configResolved(config) {
      building = config.command === 'build';
    },
    resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
    load(id) {
      if (id !== `\0${ID}`) return undefined;
      const { withLocation } = inspectCertificates();
      if (building && withLocation.length) {
        this.error(
          `These photos reveal where they were taken. Remove the location, or use a screenshot: ${withLocation.join(', ')}`,
        );
      }
      const files = readFiles();
      if (building) {
        for (const { path, data } of files) this.emitFile({ type: 'asset', fileName: path, source: data });
      }
      return `export default ${JSON.stringify(files.map(({ name, path }) => ({ name, url: `/${path}` })))}`;
    },
    // While developing, serve the files and refresh the page when one changes.
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (!request.url.startsWith('/assets/certificate-')) return next();
        const file = readFiles().find(({ path }) => `/${path}` === request.url.split('?')[0]);
        if (!file) return next();
        response.setHeader('Content-Type', file.type);
        return response.end(file.data);
      });
      server.watcher.add(folder);
      server.watcher.on('all', (event, path) => {
        if (!path.startsWith(folder)) return;
        const module = server.moduleGraph.getModuleById(`\0${ID}`);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      });
    },
  };
}
