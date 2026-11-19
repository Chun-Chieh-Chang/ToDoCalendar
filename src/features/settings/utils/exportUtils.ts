import { format } from 'date-fns';
import { storageService } from '../../../services/storage';

export const exportDataWithDialog = async (forceDownload = false) => {
    let jsonStr: string;
    try {
        jsonStr = await storageService.exportData();
    } catch (err: any) {
        throw new Error(`取得備份資料失敗：${err.message}`);
    }
    const timestamp = format(new Date(), 'yyyyMMdd_HHmmss');
    const defaultFilename = `ToDoCalendar_Backup_${timestamp}.json`;

    // 1. Electron 桌面版優先處理（除非使用者強制要求下載模式）
    if (!forceDownload && typeof (window as any).electronAPI !== 'undefined') {
        try {
            const res = await (window as any).electronAPI.saveExportFile({
                content: jsonStr,
                defaultFilename
            });
            if (res.success) {
                return { success: true, filePath: res.filePath };
            } else if (res.error) {
                // Electron 端回傳實際錯誤訊息，拋出以便上層顯示
                throw new Error(res.error);
            }
            // res.success === false 且 res.error === undefined：視為使用者取消
            return { success: false, canceled: true };
        } catch (err: any) {
            // Electron 保存失敗（例如視窗未就緒、IPC 通訊失敗等），回退到下載模式
            console.error('Electron export failed, falling back to download:', err);
        }
    }

    // 3. 傳統下載模式 (Web / Safari / Firefox / Mobile / GitHub Pages)
    try {
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const href = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = href;
        link.download = defaultFilename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(href);
        return { success: true, method: 'download' };
    } catch (err: any) {
        throw new Error(`檔案下載失敗：${err.message}`);
    }
};
