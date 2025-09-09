import React, { useMemo, useState } from "react";
import styled from "styled-components";
import { Menu, Drawer, Button, Layout, Image } from "antd";
import { MenuOutlined, DownOutlined } from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";
import TopHeader from "./TopHeader";
import { HeaderLang } from "../lang/HeaderLang";
import { routeConstant } from "../config/routeConstant";
import { LUTON_LOGO } from "../config/Constant";

const { Header } = Layout

const HeaderContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
`;

const HeaderWrapper = styled(Header)`
  background: #000000 !important;
  color: #ffffff !important;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  height: auto;
  min-height: 100px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 0 20px;
    height: 60px;
  }
`;

const DesktopMenu = styled(Menu)`
  display: flex !important;
  color: #fff !important;
  flex-wrap: wrap !important;
  background: transparent;
  border-bottom: none;
  justify-content: flex-end;
  flex: 1;
  
  .ant-menu-overflow-item-rest {
    display: none !important;
  }
    
  .ant-menu-item,
  .ant-menu-submenu-title {
    color: #ffffff !important;
    transition: color 0.3s ease, border-bottom 0.3s ease;
    min-width: auto;
    padding: 0 15px;
    text-align: center;
    font-size: 16px;
    font-weight: 600;
  }

  .ant-menu-item:hover,
  .ant-menu-submenu-title:hover {
    color: #ffffff !important;
  }

  .ant-menu-item-selected {
    color: #ffffff !important;
  }

  @media (max-width: 768px) {
    display: none !important;
  }
`;

const MobileMenuButton = styled(Button)`
  display: none;
  background: transparent;
  color: #fff;
  border: none;
  font-size: 22px;

  @media (max-width: 768px) {
    display: block;
  }
`;

const DesktopNav = styled.div`
  display: flex;
  color: #fff;
  align-items: center;
  flex: 1;
  justify-content: flex-end;

  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileMenu = styled(Menu)`
  width: 100%;
  text-align: center;
  background: transparent;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-right: none;

  .ant-menu-item, .ant-menu-submenu-title {
    margin: 15px 0;
    color: #ffffff;
    font-size: 20px;
    font-weight: 600;
    transition: color 0.3s;
  }

  .ant-menu-item:hover, .ant-menu-submenu-title:hover {
    color: #ffcc00;
  }

  .ant-menu-item-selected {
    color: #ffcc00 !important;
  }
`;


const HeaderPanel = () => {
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  const menuItems = useMemo(() => (
  <>
    <Menu.Item key={routeConstant.HOME}><Link to={routeConstant.HOME}>{HeaderLang.HOME}</Link></Menu.Item>
    <Menu.SubMenu title={<span>{HeaderLang.ABOUT_US}<DownOutlined /></span>}>
      <Menu.Item key={routeConstant.ABOUT}><Link to={routeConstant.ABOUT}>{HeaderLang.WHO_WE_ARE}</Link></Menu.Item>
      <Menu.Item key={routeConstant.INFRASTRUCTURE}><Link to={routeConstant.INFRASTRUCTURE}>{HeaderLang.INFRASTRUCTURE}</Link></Menu.Item>
      <Menu.Item key={routeConstant.TECHNICAL_SPECIFICATION}><Link to={routeConstant.TECHNICAL_SPECIFICATION}>{HeaderLang.TECHNICAL_SPECIFICATION}</Link></Menu.Item>
    </Menu.SubMenu>
    <Menu.Item key={routeConstant.COLLECTION}><Link to={routeConstant.COLLECTION}>{HeaderLang.COLLECTION}</Link></Menu.Item>
    <Menu.Item key={routeConstant.EXPORT}><Link to={routeConstant.EXPORT}>{HeaderLang.EXPORT}</Link></Menu.Item>
    <Menu.SubMenu title={<span>{HeaderLang.CATALOGUE}<DownOutlined /></span>}>
      <Menu.Item key={routeConstant.CATALOGUE_400X400}><Link to={routeConstant.CATALOGUE_400X400}>{HeaderLang.CATALOGUE_400X400}</Link></Menu.Item>
      <Menu.Item key={routeConstant.CATALOGUE_500X500}><Link to={routeConstant.CATALOGUE_500X500}>{HeaderLang.CATALOGUE_500X500}</Link></Menu.Item>
      <Menu.Item key={routeConstant.E_CATALOGUE}><Link to={routeConstant.E_CATALOGUE}>{HeaderLang.E_CATALOGUE}</Link></Menu.Item>
    </Menu.SubMenu>
    <Menu.Item key={routeConstant.CONTACT}><Link to={routeConstant.CONTACT}>{HeaderLang.CONTACT_US}</Link></Menu.Item>
  </>
), []);

  return (
    <HeaderContainer>
      <TopHeader />
      <HeaderWrapper>
        <Link to="/">
          <Image src={LUTON_LOGO} height={70} alt="Logo" preview={false} />
        </Link>
        <DesktopNav>
          <DesktopMenu
            mode="horizontal"
            selectedKeys={[location.pathname]}
            overflowedIndicator={null}
          >
            {menuItems}
          </DesktopMenu>
        </DesktopNav>
        <MobileMenuButton icon={<MenuOutlined />} onClick={() => setVisible(true)} />
        <Drawer
          title={null}
          placement="right"
          onClose={() => setVisible(false)}
          open={visible}
          width="100%"
          closable={true}
          bodyStyle={{
            padding: 0,
            height: '100vh',
            backgroundColor: '#111111',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <MobileMenu>
            {menuItems}
          </MobileMenu>
        </Drawer>

      </HeaderWrapper>
    </HeaderContainer>
  );
};

export default HeaderPanel;
