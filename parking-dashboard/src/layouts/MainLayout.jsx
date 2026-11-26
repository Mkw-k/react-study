import { Layout, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import Sidebar from '../components/Sidebar';

const { Header, Content } = Layout;

function MainLayout({ children }) {
    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sidebar />

            <Layout>
                <Header style={{
                    background: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
                    <h2>주차 관리 시스템</h2>

                    <div>
                        <Avatar icon={<UserOutlined />} />
                        <span style={{ marginLeft: 10 }}>
                            관리자
                        </span>
                    </div>
                </Header>

                <Content style={{ padding: 24 }}>
                    {children}
                </Content>
            </Layout>
        </Layout>
    );
}

export default MainLayout;