import { memo } from 'react';

function BlackFridayBanner() {
    // Get current date in Turkish format
    const getCurrentDate = () => {
        const today = new Date();
        const day = today.getDate();
        const month = today.toLocaleDateString('tr-TR', { month: 'long' });
        return `${day} ${month}`;
    };

    return (
        <div className="bg-black text-white py-3 px-4 text-center relative z-10">
            <p className="text-sm md:text-base leading-tight">
                Özel fiyatla son gün. Sadece{' '}
                <strong className="font-extrabold" style={{ color: '#FDD835' }}>BUGÜN</strong>,{' '}
                <strong className="font-extrabold" style={{ color: '#FDD835' }}>{getCurrentDate()}</strong>
            </p>
        </div>
    );
}

export default memo(BlackFridayBanner);
