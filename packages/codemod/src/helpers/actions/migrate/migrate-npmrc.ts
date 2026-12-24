import { KHULNASOFTUI_PREFIX, NEXTUI_PREFIX } from '../../../constants/prefix';
import { getStore, writeFileAndUpdateStore } from '../../store';

export function migrateNpmrc(files: string[]) {
  for (const file of files) {
    const rawContent = getStore(file, 'rawContent');
    const content = rawContent.replaceAll(NEXTUI_PREFIX, KHULNASOFTUI_PREFIX);

    writeFileAndUpdateStore(file, 'rawContent', content);
  }
}
