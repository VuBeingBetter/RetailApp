import { useCallback, useState } from "react";

export const useConfirm = <T = number>() => {
    const [isOpen, setIsOpen] = useState(false);
    const [itemToConfirm, setItemToConfirm] = useState<T | null>(null);

    const openConfirm = useCallback((item: T) => {
        setItemToConfirm(item);
        setIsOpen(true);
    }, []);

    const closeConfirm = useCallback(() => {
        setIsOpen(false);
        setItemToConfirm(null);
    }, []);

    return { isOpen, itemToConfirm, openConfirm, closeConfirm };
}