
import { User, Role, Area, Checklist, Audit, ScoredChecklist } from './types';

export const USERS: User[] = [
  { id: 'user1', username: 'manager', name: 'Nguyễn Văn An', role: Role.Manager },
  { id: 'user2', username: 'assessor', name: 'Trần Thị Bích', role: Role.Assessor },
];

export const AREAS: Area[] = [
  { id: 'area1', name: 'Phòng khám A' },
  { id: 'area2', name: 'Kho thuốc' },
  { id: 'area3', name: 'Phòng mổ B' },
  { id: 'area4', name: 'Khu vực chờ' },
];

export const S_DEFINITIONS: Record<string, string> = {
  s1: 'S1 - Sàng lọc (Seiri)',
  s2: 'S2 - Sắp xếp (Seiton)',
  s3: 'S3 - Sạch sẽ (Seiso)',
  s4: 'S4 - Săn sóc (Seiketsu)',
  s5: 'S5 - Sẵn sàng (Shitsuke)',
};

export const CHECKLISTS: Record<string, Checklist> = {
  'area1': {
    s1: { title: S_DEFINITIONS.s1, criteria: [
      { id: 'a1_s1_c1', text: 'Loại bỏ tất cả các vật dụng không cần thiết khỏi khu vực làm việc.' },
      { id: 'a1_s1_c2', text: 'Chỉ giữ lại những dụng cụ, tài liệu thực sự cần cho công việc.' },
    ]},
    s2: { title: S_DEFINITIONS.s2, criteria: [
      { id: 'a1_s2_c1', text: 'Sắp xếp dụng cụ một cách có tổ chức, dễ tìm, dễ thấy, dễ lấy.' },
      { id: 'a1_s2_c2', text: 'Có nhãn dán, chỉ dẫn rõ ràng cho từng khu vực lưu trữ.' },
    ]},
    s3: { title: S_DEFINITIONS.s3, criteria: [
      { id: 'a1_s3_c1', text: 'Sàn nhà, tường, thiết bị được giữ sạch sẽ, không bụi bẩn.' },
      { id: 'a1_s3_c2', text: 'Thùng rác được đặt đúng nơi quy định và được dọn dẹp thường xuyên.' },
    ]},
    s4: { title: S_DEFINITIONS.s4, criteria: [
      { id: 'a1_s4_c1', text: 'Duy trì tình trạng sạch sẽ, ngăn nắp một cách thường xuyên.' },
      { id: 'a1_s4_c2', text: 'Có lịch vệ sinh và kiểm tra định kỳ.' },
    ]},
    s5: { title: S_DEFINITIONS.s5, criteria: [
      { id: 'a1_s5_c1', text: 'Mọi nhân viên đều tuân thủ quy định 5S một cách tự giác.' },
      { id: 'a1_s5_c2', text: 'Trang phục, bảo hộ lao động được sử dụng đúng quy cách.' },
    ]},
  },
  'area2': { // Kho thuốc
    s1: { title: S_DEFINITIONS.s1, criteria: [
      { id: 'a2_s1_c1', text: 'Loại bỏ thuốc hết hạn, thuốc hỏng, bao bì rách.' },
      { id: 'a2_s1_c2', text: 'Không có vật dụng cá nhân trong khu vực lưu trữ thuốc.' },
    ]},
    s2: { title: S_DEFINITIONS.s2, criteria: [
      { id: 'a2_s2_c1', text: 'Thuốc được sắp xếp theo nhóm, theo thứ tự ABC hoặc FEFO.' },
      { id: 'a2_s2_c2', text: 'Kệ, tủ thuốc được dán nhãn rõ ràng, chính xác.' },
    ]},
    s3: { title: S_DEFINITIONS.s3, criteria: [
      { id: 'a2_s3_c1', text: 'Khu vực kho sạch sẽ, khô ráo, thoáng mát.' },
      { id: 'a2_s3_c2', text: 'Kiểm soát nhiệt độ, độ ẩm theo đúng quy định.' },
    ]},
  }
};

// Add remaining sections for area2
CHECKLISTS['area2']['s4'] = CHECKLISTS['area1']['s4'];
CHECKLISTS['area2']['s5'] = CHECKLISTS['area1']['s5'];
CHECKLISTS['area3'] = CHECKLISTS['area1'];
CHECKLISTS['area4'] = CHECKLISTS['area1'];

// FIX: Extracted checklist to a constant to avoid referencing INITIAL_AUDITS during its own initialization.
const audit001_checklist: ScoredChecklist = {
    s1: { title: S_DEFINITIONS.s1, criteria: [
        { id: 'a1_s1_c1', text: 'Loại bỏ tất cả các vật dụng không cần thiết khỏi khu vực làm việc.', score: 1, notes: 'Tốt', image: null },
        { id: 'a1_s1_c2', text: 'Chỉ giữ lại những dụng cụ, tài liệu thực sự cần cho công việc.', score: 1, notes: '', image: null },
    ]},
    s2: { title: S_DEFINITIONS.s2, criteria: [
        { id: 'a1_s2_c1', text: 'Sắp xếp dụng cụ một cách có tổ chức, dễ tìm, dễ thấy, dễ lấy.', score: 1, notes: '', image: null },
        { id: 'a1_s2_c2', text: 'Có nhãn dán, chỉ dẫn rõ ràng cho từng khu vực lưu trữ.', score: 0, notes: 'Thiếu vài nhãn', image: null },
    ]},
    s3: { title: S_DEFINITIONS.s3, criteria: [
        { id: 'a1_s3_c1', text: 'Sàn nhà, tường, thiết bị được giữ sạch sẽ, không bụi bẩn.', score: 1, notes: '', image: null },
        { id: 'a1_s3_c2', text: 'Thùng rác được đặt đúng nơi quy định và được dọn dẹp thường xuyên.', score: 1, notes: '', image: null },
    ]},
    s4: { title: S_DEFINITIONS.s4, criteria: [
        { id: 'a1_s4_c1', text: 'Duy trì tình trạng sạch sẽ, ngăn nắp một cách thường xuyên.', score: 1, notes: '', image: null },
        { id: 'a1_s4_c2', text: 'Có lịch vệ sinh và kiểm tra định kỳ.', score: 0, notes: 'Lịch chưa cập nhật', image: null },
    ]},
    s5: { title: S_DEFINITIONS.s5, criteria: [
        { id: 'a1_s5_c1', text: 'Mọi nhân viên đều tuân thủ quy định 5S một cách tự giác.', score: 1, notes: '', image: null },
        { id: 'a1_s5_c2', text: 'Trang phục, bảo hộ lao động được sử dụng đúng quy cách.', score: 1, notes: '', image: null },
    ]},
};

export const INITIAL_AUDITS: Audit[] = [
    {
        id: 'audit001',
        areaId: 'area1',
        assessorId: 'user2',
        date: '2024-07-15T10:00:00Z',
        totalScore: 8,
        maxScore: 10,
        checklist: audit001_checklist
    },
    {
        id: 'audit002',
        areaId: 'area2',
        assessorId: 'user2',
        date: '2024-07-16T11:00:00Z',
        totalScore: 4,
        maxScore: 6,
        checklist: {
            s1: { title: S_DEFINITIONS.s1, criteria: [
                { id: 'a2_s1_c1', text: 'Loại bỏ thuốc hết hạn, thuốc hỏng, bao bì rách.', score: 1, notes: '', image: null },
                { id: 'a2_s1_c2', text: 'Không có vật dụng cá nhân trong khu vực lưu trữ thuốc.', score: 1, notes: '', image: null },
            ]},
            s2: { title: S_DEFINITIONS.s2, criteria: [
                { id: 'a2_s2_c1', text: 'Thuốc được sắp xếp theo nhóm, theo thứ tự ABC hoặc FEFO.', score: 0, notes: 'Sắp xếp còn lộn xộn', image: null },
                { id: 'a2_s2_c2', text: 'Kệ, tủ thuốc được dán nhãn rõ ràng, chính xác.', score: 1, notes: '', image: null },
            ]},
            s3: { title: S_DEFINITIONS.s3, criteria: [
                { id: 'a2_s3_c1', text: 'Khu vực kho sạch sẽ, khô ráo, thoáng mát.', score: 1, notes: '', image: null },
                { id: 'a2_s3_c2', text: 'Kiểm soát nhiệt độ, độ ẩm theo đúng quy định.', score: 0, notes: 'Độ ẩm hơi cao', image: null },
            ]},
        }
    },
    {
        id: 'audit003',
        areaId: 'area1',
        assessorId: 'user2',
        date: '2024-06-10T09:00:00Z',
        totalScore: 7,
        maxScore: 10,
        checklist: audit001_checklist // reuse for simplicity
    },
];