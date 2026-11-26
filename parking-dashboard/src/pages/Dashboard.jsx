import { Row, Col, Card, Progress } from 'antd';
import StatCard from '../components/StatCard';
import VehicleTable from '../components/VehicleTable';

function Dashboard() {
    const total = 50;
    const occupied = 43;
    const available = total - occupied;
    const occupancyRate = (occupied / total) * 100;
    const parkingStatus =
    occupancyRate === 100 ? '만차'
    : occupancyRate >= 80 ? '혼잡'
    : '주차 가능';

    return (
        <div>
            <h1>주차장 대시보드</h1>

            <Row gutter={16}>
                <Col span={8}>
                    <StatCard
                        title="전체 주차면"
                        value={total}
                        color="#1677ff"
                    />
                </Col>

                <Col span={8}>
                    <StatCard
                        title="주차 중"
                        value={occupied}
                        color="#cf1322"
                    />
                </Col>

                <Col span={8}>
                    <StatCard
                        title="주차 가능"
                        value={available}
                        color="#3f8600"
                    />
                </Col>
            </Row>

            <Card
                title="주차장 점유율"
                style={{ marginTop: 24 }}
            >
                <Progress
                    percent={occupancyRate}
                    strokeColor={
                        occupancyRate === 100 ? '#ff4d4f'
                        : occupancyRate >= 80 ? '#faad14'
                        : '#52c41a'
                    }
                />

                <p>현재 상태: {parkingStatus}</p>
            </Card>

            <VehicleTable />

        </div>
    );
}

export default Dashboard;