import { useState } from 'react';

import { useNavigate } from 'react-router';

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

import { ROUTES } from '@constants/routes.constants';

import { NAVBAR_TEXT } from './navbar.constants';
import {
    BrandIconBadge,
    BrandLink,
    DesktopNav,
    DrawerContent,
    LeftGroup,
    MobileMenuButton,
    RightGroup,
    RoleChip,
    StyledAppBar,
    StyledNavLink,
    StyledToolbar,
} from './navbar.styles';
import type { NavbarProps, NavItem } from './navbar.types';

/**
 * Shared top navigation bar adapting links and actions for Customer and Restaurant Partner roles.
 */
export const Navbar = ({
    role,
    userName,
    cartItemCount = 0,
    onLogout,
}: NavbarProps) => {
    const navigate = useNavigate();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    const isOwner = role === 'owner';

    const navItems: NavItem[] = [
        {
            label: isOwner
                ? NAVBAR_TEXT.NAV_LABELS.RESTAURANTS_OWNER
                : NAVBAR_TEXT.NAV_LABELS.RESTAURANTS_CUSTOMER,
            path: ROUTES.RESTAURANTS,
        },
        { label: NAVBAR_TEXT.NAV_LABELS.ORDERS, path: ROUTES.ORDERS },
        ...(isOwner
            ? [{ label: NAVBAR_TEXT.NAV_LABELS.COUPONS, path: ROUTES.COUPONS }]
            : []),
    ];

    const handleNavigate = (path: string) => {
        setDrawerOpen(false);
        void navigate(path);
    };

    const handleLogout = () => {
        setAnchorEl(null);
        onLogout?.();
    };

    const initial = userName.trim().charAt(0).toUpperCase() || 'U';

    return (
        <>
            <StyledAppBar position="sticky">
                <StyledToolbar>
                    <LeftGroup>
                        <MobileMenuButton
                            edge="start"
                            aria-label={NAVBAR_TEXT.ARIA.OPEN_MENU}
                            onClick={() => setDrawerOpen(true)}
                        >
                            <MenuIcon />
                        </MobileMenuButton>

                        <BrandLink to={ROUTES.RESTAURANTS}>
                            <BrandIconBadge>
                                <RestaurantIcon fontSize="small" />
                            </BrandIconBadge>
                            <span>{NAVBAR_TEXT.BRAND_NAME}</span>
                        </BrandLink>
                    </LeftGroup>

                    <DesktopNav aria-label="Primary navigation">
                        {navItems.map((item) => (
                            <StyledNavLink key={item.path} to={item.path}>
                                {item.label}
                            </StyledNavLink>
                        ))}
                    </DesktopNav>

                    <RightGroup>
                        <RoleChip
                            size="small"
                            label={NAVBAR_TEXT.ROLE_LABELS[role]}
                            isOwner={isOwner}
                        />

                        {!isOwner && (
                            <IconButton
                                aria-label={NAVBAR_TEXT.ARIA.CART}
                                onClick={() => void navigate(ROUTES.CART)}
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
                            aria-label={NAVBAR_TEXT.ARIA.ACCOUNT_MENU}
                            onClick={(event) =>
                                setAnchorEl(event.currentTarget)
                            }
                            size="small"
                        >
                            <Avatar>{initial}</Avatar>
                        </IconButton>
                    </RightGroup>
                </StyledToolbar>
            </StyledAppBar>

            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
            >
                <DrawerContent>
                    <BrandLink
                        to={ROUTES.RESTAURANTS}
                        onClick={() => setDrawerOpen(false)}
                    >
                        <BrandIconBadge>
                            <RestaurantIcon fontSize="small" />
                        </BrandIconBadge>
                        <span>{NAVBAR_TEXT.BRAND_NAME}</span>
                    </BrandLink>
                    <Divider />
                    <List>
                        {navItems.map((item) => (
                            <ListItemButton
                                key={item.path}
                                onClick={() => handleNavigate(item.path)}
                            >
                                <ListItemText primary={item.label} />
                            </ListItemButton>
                        ))}
                    </List>
                </DrawerContent>
            </Drawer>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
            >
                <MenuItem disabled>{userName}</MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>{NAVBAR_TEXT.LOGOUT}</MenuItem>
            </Menu>
        </>
    );
};
