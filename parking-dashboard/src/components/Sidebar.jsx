import { Layout, Menu } from 'antd';
import {
    DashboardOutlined,
    CarOutlined,
    BarChartOutlined,
    SettingOutlined
} from '@ant-design/icons';

const { Sider } = Layout;

function Sidebar() {
    const items = [
        {
            key: 'dashboard',
            icon: <DashboardOutlined />,
            label: '대시보드'
        },
        {
            key: 'vehicles',
            icon: <CarOutlined />,
            label: '차량 관리'
        },
        {
            key: 'statistics',
            icon: <BarChartOutlined />,
            label: '통계 관리'
        },
        {
            key: 'settings',
            icon: <SettingOutlined />,
            label: '환경 설정'
        }
    ];

    return (
        <Sider width={220}>
            <h2 style={{
                color: 'white',
                textAlign: 'center',
                padding: '20px'
            }}>
                Parking
            </h2>

            <Menu
                theme="dark"
                mode="inline"
                defaultSelectedKeys={['dashboard']}
                items={items}
            />
        </Sider>
    );
}

export default Sidebar;