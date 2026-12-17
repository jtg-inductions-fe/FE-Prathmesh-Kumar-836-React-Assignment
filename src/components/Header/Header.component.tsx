import { useState } from 'react';

import { NavLink } from 'react-router';

import MenuIcon from '@mui/icons-material/Menu';
import {
    Divider,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
} from '@mui/material';

import { HEADER_DEFAULTS } from './Header.constants';
import {
    StyledAppBar,
    StyledBrandIconBadge,
    StyledBrandLink,
    StyledDesktopNav,
    StyledDrawerContent,
    StyledMobileMenuButton,
    StyledNavLink,
    StyledToolbar,
    StyledToolbarGroup,
} from './Header.styles';
import type { HeaderProps } from './Header.types';

/**
 * Shared top navigation bar.
 */
export const Header = ({
    brandName,
    brandPath = HEADER_DEFAULTS.BRAND_PATH,
    brandIcon,
    navItems = [],
    actions,
    primaryNavAriaLabel = HEADER_DEFAULTS.PRIMARY_NAV_ARIA_LABEL,
    openMenuAriaLabel = HEADER_DEFAULTS.OPEN_MENU_ARIA_LABEL,
}: HeaderProps) => {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const hasNavItems = navItems.length > 0;

    const handleDrawerOpen = () => setIsDrawerOpen(true);
    const handleDrawerClose = () => setIsDrawerOpen(false);

    const renderBrand = (onClick?: () => void) => (
        <StyledBrandLink to={brandPath} onClick={onClick}>
            {brandIcon && (
                <StyledBrandIconBadge component="span">
                    {brandIcon}
                </StyledBrandIconBadge>
            )}
            <span>{brandName}</span>
        </StyledBrandLink>
    );

    return (
        <>
            <StyledAppBar position="sticky" elevation={0}>
                <StyledToolbar isCentered={!hasNavItems && !actions}>
                    <StyledToolbarGroup hasStartPadding>
                        {hasNavItems && (
                            <StyledMobileMenuButton
                                size="small"
                                aria-label={openMenuAriaLabel}
                                onClick={handleDrawerOpen}
                            >
                                <MenuIcon />
                            </StyledMobileMenuButton>
                        )}

                        {renderBrand()}
                    </StyledToolbarGroup>

                    {hasNavItems && (
                        <StyledDesktopNav
                            component="nav"
                            aria-label={primaryNavAriaLabel}
                        >
                            {navItems.map((item) => (
                                <StyledNavLink key={item.path} to={item.path}>
                                    {item.label}
                                </StyledNavLink>
                            ))}
                        </StyledDesktopNav>
                    )}

                    {actions && (
                        <StyledToolbarGroup>{actions}</StyledToolbarGroup>
                    )}
                </StyledToolbar>
            </StyledAppBar>

            {hasNavItems && (
                <Drawer
                    anchor="left"
                    open={isDrawerOpen}
                    onClose={handleDrawerClose}
                >
                    <StyledDrawerContent>
                        {renderBrand(handleDrawerClose)}
                        <Divider />
                        <List>
                            {navItems.map((item) => (
                                <ListItemButton
                                    key={item.path}
                                    component={NavLink}
                                    to={item.path}
                                    onClick={handleDrawerClose}
                                >
                                    <ListItemText primary={item.label} />
                                </ListItemButton>
                            ))}
                        </List>
                    </StyledDrawerContent>
                </Drawer>
            )}
        </>
    );
};
