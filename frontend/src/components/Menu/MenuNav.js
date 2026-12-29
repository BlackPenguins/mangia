import { useCallback } from 'react';
import { Button } from 'reactstrap';
import './MenuNav.scss';
import PageNumberButton from './PageNumberButton';
import { useAuth, useBetterModal } from '@blackpenguins/penguinore-common-ext';
import FridgeModal from './FridgeModal';
import { BarChart2, RefreshCw } from 'react-feather';

const MenuNav = ({ menus, weekOfYear, page, setPage, fetchMenu, showAuditInformation, setShowAuditInformation }) => {
    const authContext = useAuth();
    const tokenFromStorage = authContext.tokenFromStorage;

    const hasAtLeastOneMenu = menus.filter((m) => m.menuID).length > 0;

    const generateMenu = useCallback(async () => {
        await fetch(`/api/menu/generate/${page}`, {
            method: 'POST',
            headers: {
                // This is required. NodeJS server won't know how to read it without it.
                'Content-Type': 'application/json',
                Authorization: `Bearer ${tokenFromStorage}`,
            },
        });
        fetchMenu(page);
    }, [page, tokenFromStorage, fetchMenu]);

    const { modal, openModal } = useBetterModal({
        title: 'Rebuild the Menu',
        size: 'md',
        footer: (closeModal) => (
            <>
                <Button
                    className="mangia-btn danger"
                    onClick={() => {
                        generateMenu();
                        closeModal();
                    }}
                >
                    Yes, Rebuild
                </Button>
            </>
        ),
        content: () => <div>Are you sure you want to re-build this menu? Your previous recipes will be lost for this week.</div>,
    });

    const generateButtonHandler = useCallback(() => {
        if (hasAtLeastOneMenu) {
            openModal();
        } else {
            generateMenu();
        }
    }, [generateMenu, hasAtLeastOneMenu, openModal]);

    return (
        <div className="weekly-menu-controls">
            {modal}
            {authContext.isAdmin && (
                <div className="top-buttons">
                    <div>
                        <Button onClick={() => setShowAuditInformation( (prevState) => !prevState)} className="menu-btn mangia-btn info">
                            <BarChart2/> 
                        </Button>
                        <span>Audit {showAuditInformation ? "Off" : "On"}</span>
                    </div>
                    <div>
                        <Button onClick={generateButtonHandler} className="menu-btn mangia-btn success">
                            <RefreshCw/>
                        </Button>
                         <span>Build Menu</span>
                    </div>
                    <FridgeModal/>
                </div>
            )}
            <div className="week-navigation">
                <PageNumberButton mobileLabel="<" label="Previous Week" page={page - 1} setPage={setPage} />
                <span className="week-label">{weekOfYear || "..."}</span>
                <PageNumberButton mobileLabel=">" label="Next Week" page={page + 1} setPage={setPage} />
            </div>
        </div>
    );
};

export default MenuNav;
