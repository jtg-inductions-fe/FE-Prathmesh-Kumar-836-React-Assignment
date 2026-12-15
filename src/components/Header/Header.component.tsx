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
} from './Header.styles';
import type { HeaderProps } from './Header.types';

/**
 * Shared top navigation bar that renders role-specific props and callbacks.
 */
export const Header = ({
    isOwner,
    text,
    roleLabel,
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
        <BrandLink to={brandPath} onClick={onClick}>
            <BrandIconBadge>
                <RestaurantIcon fontSize="small" />
            </BrandIconBadge>
            <span>{text.brandName}</span>
        </BrandLink>
    );

    return (
        <>
            <StyledAppBar position="sticky" elevation={0}>
                <StyledToolbar>
                    <LeftGroup>
                        <MobileMenuButton
                            edge="start"
                            aria-label={text.aria.openMenu}
                            onClick={onOpenDrawer}
                        >
                            <MenuIcon />
                        </MobileMenuButton>

                        {renderBrand()}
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
                    </RightGroup>
                </StyledToolbar>
            </StyledAppBar>

            <Drawer anchor="left" open={isDrawerOpen} onClose={onCloseDrawer}>
                <DrawerContent>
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
};
