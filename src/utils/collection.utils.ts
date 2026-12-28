export const mergeRecordsById = <T extends { id: string }>(
    localItems: readonly T[],
    remoteItems?: readonly T[],
    shouldPreferRemote?: (localItem: T, remoteItem: T) => boolean,
): T[] => {
    const merged = new Map<string, T>();

    for (const item of localItems) {
        merged.set(item.id, item);
    }

    if (remoteItems) {
        for (const remoteItem of remoteItems) {
            const localItem = merged.get(remoteItem.id);
            if (!localItem || shouldPreferRemote?.(localItem, remoteItem)) {
                merged.set(remoteItem.id, remoteItem);
            }
        }
    }

    return Array.from(merged.values());
};
