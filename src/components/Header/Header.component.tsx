import { NavLink } from 'react-router';

import MenuIcon from '@mui/icons-material/Menu';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import {
    Avatar,
    Badge,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItemButton,
    ListItemText,
    Menu,
    MenuItem,
} from '@mui/material';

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
 * Shared top navigation bar that renders role-specific props and callbacks.
 */
export const Header = ({
    isOwner,
    text,
    userName,
    userInitial,
    cartItemCount,
    navItems,
    brandPath,
    cartPath,
    isDrawerOpen,
    accountMenuAnchor,
    onOpenDrawer,
    onCloseDrawer,
    onOpenAccountMenu,
    onCloseAccountMenu,
    onLogout,
}: HeaderProps) => {
    const renderBrand = (onClick?: () => void) => (
        <StyledBrandLink to={brandPath} onClick={onClick}>
            <StyledBrandIconBadge component="span">
                <RestaurantIcon fontSize="small" />
            </StyledBrandIconBadge>
            <span>{text.brandName}</span>
        </StyledBrandLink>
    );

    return (
        <>
            <StyledAppBar position="sticky" elevation={0}>
                <StyledToolbar>
                    <StyledToolbarGroup hasStartPadding>
                        <StyledMobileMenuButton
                            size="small"
                            aria-label={text.aria.openMenu}
                            onClick={onOpenDrawer}
                        >
                            <MenuIcon />
                        </StyledMobileMenuButton>

                        {renderBrand()}
                    </StyledToolbarGroup>

                    <StyledDesktopNav
                        component="nav"
                        aria-label={text.aria.primaryNavigation}
                    >
                        {navItems.map((item) => (
                            <StyledNavLink key={item.path} to={item.path}>
                                {item.label}
                            </StyledNavLink>
                        ))}
                    </StyledDesktopNav>

                    <StyledToolbarGroup>
                        {!isOwner && (
                            <IconButton
                                component={NavLink}
                                to={cartPath}
                                aria-label={text.aria.cart}
                            >
                                <Badge
                                    badgeContent={cartItemCount}
                                    color="primary"
                                >
                                    <ShoppingCartOutlinedIcon />
                                </Badge>
                            </IconButton>
                        )}

                        <IconButton
                            aria-label={text.aria.accountMenu}
                            onClick={onOpenAccountMenu}
                            size="small"
                        >
                            <Avatar>{userInitial}</Avatar>
                        </IconButton>
                    </StyledToolbarGroup>
                </StyledToolbar>
            </StyledAppBar>

            <Drawer anchor="left" open={isDrawerOpen} onClose={onCloseDrawer}>
                <StyledDrawerContent>
                    {renderBrand(onCloseDrawer)}
                    <Divider />
                    <List>
                        {navItems.map((item) => (
                            <ListItemButton
                                key={item.path}
                                component={NavLink}
                                to={item.path}
                                onClick={onCloseDrawer}
                            >
                                <ListItemText primary={item.label} />
                            </ListItemButton>
                        ))}
                    </List>
                </StyledDrawerContent>
            </Drawer>

            <Menu
                anchorEl={accountMenuAnchor}
                open={Boolean(accountMenuAnchor)}
                onClose={onCloseAccountMenu}
            >
                <MenuItem disabled>{userName}</MenuItem>
                <Divider />
                <MenuItem onClick={onLogout}>{text.logout}</MenuItem>
            </Menu>
        </>
    );
};
