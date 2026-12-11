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
} from './Navbar.styles';
import type { NavbarProps } from './Navbar.types';

/**
 * Shared top navigation bar that renders role-specific props and callbacks.
 */
export const Navbar = ({
    isOwner,
    text,
    roleLabel,
    userName,
    userInitial,
    cartItemCount,
    navItems,
    brandPath,
    isDrawerOpen,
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
                        aria-label={text.aria.openMenu}
                        onClick={onOpenDrawer}
                    >
                        <MenuIcon />
                    </MobileMenuButton>

                    <BrandLink to={brandPath}>
                        <BrandIconBadge>
                            <RestaurantIcon fontSize="small" />
                        </BrandIconBadge>
                        <span>{text.brandName}</span>
                    </BrandLink>
                </LeftGroup>

                <DesktopNav aria-label={text.aria.primaryNavigation}>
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
                            aria-label={text.aria.cart}
                            onClick={onCartClick}
                        >
                            <Badge badgeContent={cartItemCount} color="primary">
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
                </RightGroup>
            </StyledToolbar>
        </StyledAppBar>

        <Drawer anchor="left" open={isDrawerOpen} onClose={onCloseDrawer}>
            <DrawerContent>
                <BrandLink to={brandPath} onClick={onCloseDrawer}>
                    <BrandIconBadge>
                        <RestaurantIcon fontSize="small" />
                    </BrandIconBadge>
                    <span>{text.brandName}</span>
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
            <MenuItem onClick={onLogout}>{text.logout}</MenuItem>
        </Menu>
    </>
);
