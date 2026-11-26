import { Card, Table, Tag, Pagination } from 'antd';

function VehicleTable() {

    const vehicles = [
        {
            id: 1,
            vehicleNumber: '12가 3456',
            entryTime: '13:20',
            status: 'PARKED',
            vehicleType: 'SUV'
        },
        {
            id: 2,
            vehicleNumber: '34나 5678',
            entryTime: '13:35',
            status: 'PARKED',
            vehicleType: 'SUV'
        },
        {
            id: 3,
            vehicleNumber: '56다 7890',
            entryTime: '14:02',
            status: 'EXITED',
            vehicleType: '승용차'
        },
        {
            id: 4,
            vehicleNumber: '341나 5348',
            entryTime: '11:15',
            status: 'PARKED',
            vehicleType: '화물차'
        }, {
            id: 5,
            vehicleNumber: '347구 5124',
            entryTime: '10:20',
            status: 'EXITED',
            vehicleType: '승용차'
        },
    ];

    const columns = [
        {
            title: '차량 번호',
            dataIndex: 'vehicleNumber',
            key: 'vehicleNumber'
        },
        {
            title: '입차 시간',
            dataIndex: 'entryTime',
            key: 'entryTime'
        },
        {
            title: '차량 종류',
            dataIndex: 'vehicleType',
            key: 'vehicleType'
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'PARKED' ? 'green' : 'default'}>
                    {status === 'PARKED' ? '주차 중' : '출차 완료'}
                </Tag>
            )
        }
    ];

    return (
        <Card
            title="최근 입차 차량"
            style={{ marginTop: 24 }}
        >
            <Table
                columns={columns}
                dataSource={vehicles}
                rowKey="id"
                pagination={{ pageSize: 3 }}
            />
        </Card>
    );
}

export default VehicleTable;