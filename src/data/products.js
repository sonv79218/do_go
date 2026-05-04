import pic1 from "../assets/images/product/1.jpg";
import pic2 from "../assets/images/product/2.jpg";
import pic3 from "../assets/images/product/3.jpg";
import pic4 from "../assets/images/product/4.jpg";
import pic5 from "../assets/images/product/5.jpg";
import pic6 from "../assets/images/product/6.png";
import pic7 from "../assets/images/product/7.png";
import pic8 from "../assets/images/product/8.png";
import pic9 from "../assets/images/product/9.png";
import pic10 from "../assets/images/product/10.png";

export const products = [
  {
    id: 1,
    name: "Sofa gỗ sồi hiện đại",
    slug: "sofa-go-soi-hien-dai",
    price: 12000000,
    salePrice: null,
    category: "phong-khach",
    style: "hien-dai",
    material: "Gỗ sồi tự nhiên",
    size: "2m2",

    cover: pic1,
    images: [pic2, pic3, pic4],

    description: "Sofa thiết kế hiện đại, phù hợp chung cư.",
    features: ["Gỗ tự nhiên", "Chống mối mọt", "Bền 20 năm"],
    isFeatured: true,
    isSale: false,
  },

  {
    id: 2,
    name: "Bộ bàn ghế hoàng gia gỗ hương",
    slug: "ban-ghe-hoang-gia-go-huong",
    price: 85000000,
    salePrice: null,
    category: "phong-khach",
    style: "hoang-gia",
    material: "Gỗ hương đá",
    size: "2m6",

    cover: pic2,
    images: [pic1, pic3, pic4],

    description: "Thiết kế hoàng gia sang trọng đẳng cấp.",
    features: ["Đục tay", "Gỗ quý", "Hàng VIP"],
    isFeatured: true,
    isSale: false,
  },

  {
    id: 3,
    name: "Giường ngủ gỗ óc chó",
    slug: "giuong-ngu-go-oc-cho",
    price: 18000000,
    salePrice: 16000000,
    category: "phong-ngu",
    style: "hien-dai",
    material: "Gỗ óc chó",
    size: "1m8 x 2m",

    cover: pic3,
    images: [pic5, pic6, pic7],

    description: "Giường ngủ sang trọng, vân gỗ đẹp.",
    features: ["Chắc chắn", "Chống cong vênh"],
    isFeatured: false,
    isSale: true,
  },

  {
    id: 4,
    name: "Tủ quần áo gỗ xoan đào",
    slug: "tu-quan-ao-go-xoan-dao",
    price: 14000000,
    salePrice: null,
    category: "phong-ngu",
    style: "hien-dai",
    material: "Gỗ xoan đào",
    size: "3 cánh",

    cover: pic4,
    images: [pic2, pic5, pic8],

    description: "Tủ rộng rãi, phù hợp gia đình.",
    features: ["Nhiều ngăn", "Bền đẹp"],
    isFeatured: false,
    isSale: false,
  },

  {
    id: 5,
    name: "Bàn ăn 8 ghế gỗ gõ đỏ",
    slug: "ban-an-8-ghe-go-go-do",
    price: 28000000,
    salePrice: null,
    category: "phong-an",
    style: "tan-co-dien",
    material: "Gỗ gõ đỏ",
    size: "2m4",

    cover: pic5,
    images: [pic1, pic6, pic9],

    description: "Bàn ăn sang trọng cho gia đình lớn.",
    features: ["8 ghế", "Nguyên khối"],
    isFeatured: true,
    isSale: false,
  },

  {
    id: 6,
    name: "Tủ bếp gỗ công nghiệp cao cấp",
    slug: "tu-bep-go-cong-nghiep",
    price: 22000000,
    salePrice: 20000000,
    category: "phong-bep",
    style: "hien-dai",
    material: "Gỗ MDF chống ẩm",
    size: "Full bếp",

    cover: pic6,
    images: [pic2, pic4, pic7],

    description: "Tủ bếp hiện đại chống nước.",
    features: ["Chống ẩm", "Thiết kế thông minh"],
    isFeatured: false,
    isSale: true,
  },

  {
    id: 7,
    name: "Sập thờ gỗ hương đá",
    slug: "sap-tho-go-huong-da",
    price: 45000000,
    salePrice: null,
    category: "phong-tho",
    style: "truyen-thong",
    material: "Gỗ hương đá",
    size: "2m2",

    cover: pic7,
    images: [pic3, pic8, pic9],

    description: "Sập thờ chạm khắc tinh xảo.",
    features: ["Đục tay", "Phong thủy tốt"],
    isFeatured: true,
    isSale: false,
  },

  {
    id: 8,
    name: "Án gian thờ gỗ gụ",
    slug: "an-gian-tho-go-gu",
    price: 18000000,
    salePrice: null,
    category: "phong-tho",
    style: "truyen-thong",
    material: "Gỗ gụ",
    size: "1m97",

    cover: pic8,
    images: [pic1, pic5, pic10],

    description: "Án gian thờ truyền thống.",
    features: ["Bền chắc", "Hoa văn cổ"],
    isFeatured: false,
    isSale: false,
  },

  {
    id: 9,
    name: "Bàn giám đốc gỗ lim",
    slug: "ban-giam-doc-go-lim",
    price: 32000000,
    salePrice: null,
    category: "van-phong",
    style: "hoang-gia",
    material: "Gỗ lim",
    size: "1m8",

    cover: pic9,
    images: [pic2, pic6, pic8],

    description: "Bàn làm việc sang trọng cho lãnh đạo.",
    features: ["Cứng chắc", "Đẳng cấp"],
    isFeatured: true,
    isSale: false,
  },

  {
    id: 10,
    name: "Ghế giám đốc da + gỗ",
    slug: "ghe-giam-doc-da-go",
    price: 8500000,
    salePrice: null,
    category: "van-phong",
    style: "hien-dai",
    material: "Gỗ + da cao cấp",
    size: "tiêu chuẩn",

    cover: pic10,
    images: [pic3, pic7, pic9],

    description: "Ghế êm ái cho văn phòng.",
    features: ["Ergonomic", "Xoay 360 độ"],
    isFeatured: false,
    isSale: false,
  },
];