import { useEffect, useMemo, useState } from "react";
import { listLanguages, Lang } from "../api/listLanguages";
import { groupByBase, parentLabelForGroup } from "../utils/langGrouping";

export type ParentEntry = { base: string; label: string; code: string };

const PARENTS_CACHE = "menu_parents_v1";

export function useMenuLanguages() {
  const [loading, setLoading] = useState(true);
  const [parents, setParents] = useState<ParentEntry[]>([]);
  const [groups, setGroups] = useState<Record<string, Lang[]>>({});
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const cachedParents = sessionStorage.getItem(PARENTS_CACHE);
        if (cachedParents) {
          const parsed = JSON.parse(cachedParents) as {
            parents: ParentEntry[];
            groups: Record<string, Lang[]>;
          };
          setParents(parsed.parents);
          setGroups(parsed.groups);
          setLoading(false);
          return;
        }

        const allLangs = await listLanguages();
        const filtered = allLangs.filter((lang) => lang.code !== "auto");
        const langsByBase = groupByBase(filtered);

        const hasChinese = Boolean(langsByBase["zh"]);
        const baseCandidates = Object.keys(langsByBase);

        const pickFourRandomBases = (): string[] => {
          const pool = hasChinese ? baseCandidates.filter((b) => b !== "zh") : baseCandidates;
          const shuffled = [...pool].sort(() => Math.random() - 0.5);
          return shuffled.slice(0, 4);
        };

        const selectedBases = hasChinese ? ["zh", ...pickFourRandomBases()] : pickFourRandomBases();

        const selectedParents: ParentEntry[] = selectedBases.map((base) => ({
          base: base,
          label: parentLabelForGroup(langsByBase[base]),
          code: langsByBase[base][0].code,
        }));

        const langsData = { parents: selectedParents, groups: langsByBase };
        sessionStorage.setItem(PARENTS_CACHE, JSON.stringify(langsData));

        setParents(selectedParents);
        setGroups(langsByBase);
      } catch (e) {
        setError(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { loading, error, parents, groups };
}
