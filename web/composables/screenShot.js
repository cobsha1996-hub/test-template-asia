import html2canvas from 'html2canvas';

export const useScreenShot = () => {
    const takeScreenShot = async (el) => {
        const canvas = await html2canvas(el);
        const dataUrl = canvas.toDataURL('image/png');

        return dataUrl;
    };

    return {
        takeScreenShot
    };
};
