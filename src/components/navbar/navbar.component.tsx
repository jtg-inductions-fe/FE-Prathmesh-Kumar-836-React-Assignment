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
import type { NavbarProps } from './navbar.types';

/**
 * Shared top navigation bar that renders role-specific props and callbacks.
 */
export const Navbar = ({
    isOwner,
    roleLabel,
    userName,
    userInitial,
    cartItemCount,
    navItems,
    brandPath,
    drawerOpen,
    accountMenuAnchor,
    onOpenDrawer,
    onCloseDrawer,
    onNavigate,
    onCartClick,
    onOpenAccountMenu,
    onCloseAccountMenu,
    onLogout,
}: NavbarProps) => (
    <>
        <StyledAppBar position="sticky">
            <StyledToolbar>
                <LeftGroup>
                    <MobileMenuButton
                        edge="start"
                        aria-label={NAVBAR_TEXT.ARIA.OPEN_MENU}
                        onClick={onOpenDrawer}
                    >
                        <MenuIcon />
                    </MobileMenuButton>

                    <BrandLink to={brandPath}>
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
                        label={roleLabel}
                        isOwner={isOwner}
                    />

                    {!isOwner && (
                        <IconButton
                            aria-label={NAVBAR_TEXT.ARIA.CART}
                            onClick={onCartClick}
                        >
                            <Badge badgeContent={cartItemCount} color="primary">
                                <ShoppingCartOutlinedIcon />
                            </Badge>
                        </IconButton>
                    )}

                    <IconButton
                        aria-label={NAVBAR_TEXT.ARIA.ACCOUNT_MENU}
                        onClick={onOpenAccountMenu}
                        size="small"
                    >
                        <Avatar>{userInitial}</Avatar>
                    </IconButton>
                </RightGroup>
            </StyledToolbar>
        </StyledAppBar>

        <Drawer anchor="left" open={drawerOpen} onClose={onCloseDrawer}>
            <DrawerContent>
                <BrandLink to={brandPath} onClick={onCloseDrawer}>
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
                            onClick={() => onNavigate(item.path)}
                        >
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    ))}
                </List>
            </DrawerContent>
        </Drawer>

        <Menu
            anchorEl={accountMenuAnchor}
            open={Boolean(accountMenuAnchor)}
            onClose={onCloseAccountMenu}
        >
            <MenuItem disabled>{userName}</MenuItem>
            <Divider />
            <MenuItem onClick={onLogout}>{NAVBAR_TEXT.LOGOUT}</MenuItem>
        </Menu>
    </>
);
