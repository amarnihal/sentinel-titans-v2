// Unified Vehicle Database for Sentinel Titans
// This database pulls from the "All Vehicles" folders and is used by both
// the featured vehicles section and the full vehicles page

const vehiclesDatabase = {
    // SUV Category
    suv: [
        {
            id: 'lexus-lx600',
            name: 'Armored Lexus LX600',
            category: 'suv',
            categoryDisplay: 'Armored SUV',
            thumbnail: 'assets/images/All Vehicles/suvs/LEXUS 600/LEXUS 600-thumbnail.png',
            images: [
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113047.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_112941.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113014.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113027.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113104.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113138.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113157.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113219.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113246.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113345.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113357.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113448.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113512.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113528.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113537.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113706.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113710.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113718.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113721.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113728.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113731.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113736.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113800.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113807.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113815.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113819.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113823.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113826.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113939.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_113950.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_114013.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_114028.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_114112.jpg',
                'assets/images/All Vehicles/suvs/LEXUS 600/20250222_114117.jpg'
            ],
            featured: true,
            description: 'Luxury armored SUV with advanced protection systems'
        },
		{
			id: 'toyota-land-cruiser-prado',
			name: 'Toyota Land Cruiser Prado',
			category: 'suv',
			categoryDisplay: 'Armored SUV',
			thumbnail: 'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/Toyota Land Cruiser Prado White-thumbnail.png',
			images: [
				'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/IMG_1454.jpg',
				'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/IMG_1459.jpg',
				'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/IMG_1461.png',
				'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/IMG_1468.png',
				'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/IMG_1471.jpg',
				'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/IMG_1474.png',
				'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/IMG_1476.png',
				'assets/images/All Vehicles/suvs/Toyota Land Cruiser Prado/IMG_1479.jpg'
			],
			featured: false,
			description: 'Armored Toyota Land Cruiser Prado with enhanced protection and comfort'
		},
        {
            id: 'toyota-land-cruiser-300',
            name: 'Toyota Land Cruiser 300',
            category: 'suv',
            categoryDisplay: 'Armored SUV',
            thumbnail: 'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/ToyotaLandCruiser300Black_thumbnail.png',
            images: [
                'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/20250317_124009.jpg',
                'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/20250317_124025.jpg',
                'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/20250317_124039.jpg',
                'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/20250317_124052.jpg',
                'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/20250317_124104.jpg',
                'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/20250317_124156.jpg',
                'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/20250317_124213.jpg',
                'assets/images/All Vehicles/suvs/Toyota Land Cruiser 300/20250317_124235.jpg'
            ],
            video: null,
            featured: true,
            description: 'Flagship armored Toyota Land Cruiser 300 combining modern luxury, off-road capability, and advanced ballistic protection',
            specifications: {
                'YEAR': '2024',
                'MAKE': 'Toyota',
                'MODEL': 'Land Cruiser 300',
                'BODY': 'SUV',
                'ARMOR LEVEL': 'B6+',
                'TRANSMISSION': '10-Speed Automatic',
                'ENGINE': '3.5L Twin-Turbo V6',
                'HORSEPOWER': '409 HP',
                'DRIVETRAIN': '4WD',
                'DIMENSIONS (MM)': '4985 x 1980 x 1945',
                'WHEELBASE (MM)': '2850',
                'SEATING CAPACITY': '7',
                'FUEL CAPACITY': '80L',
                'AVAILABILITY': 'In Stock'
            }
        },
        {
            id: 'gmc-yukon-denali',
            name: 'GMC Yukon Denali',
            category: 'suv',
            categoryDisplay: 'Armored SUV',
            thumbnail: 'assets/images/All Vehicles/suvs/GMC Yukon Denali/GMCYukonDenali_thumbnail.png',
            images: [
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_182836.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_182840.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_182851.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_182902.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_182918.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_182930.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_182958.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183009.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183028.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183529.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183611.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183624.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183631.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183656.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183719.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183733.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183800.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183819.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183838.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183858.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_183912.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_184000.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_184019.jpg',
                'assets/images/All Vehicles/suvs/GMC Yukon Denali/20241116_184216.jpg'
            ],
            video: null,
            featured: true,
            description: 'Premium armored full-size SUV combining luxury with advanced security features',
            specifications: {
                'YEAR': '2024',
                'MAKE': 'GMC',
                'MODEL': 'Yukon Denali',
                'BODY': 'SUV',
                'ARMOR LEVEL': 'B6+',
                'TRANSMISSION': '10-Speed Automatic',
                'ENGINE': '6.2L V8',
                'HORSEPOWER': '420 HP',
                'DRIVETRAIN': 'AWD',
                'DIMENSIONS (MM)': '5700 x 2045 x 1940',
                'WHEELBASE (MM)': '3070',
                'SEATING CAPACITY': '7-8',
                'FUEL CAPACITY': '98L',
                'AVAILABILITY': 'In Stock'
            }
        },
        {
            id: 'toyota-tlc78',
            name: 'Toyota Land Cruiser 78',
            category: 'suv',
            categoryDisplay: 'Armored SUV',
            thumbnail: 'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/Toyota Land Cruiser 78-thumbnail.png',
            images: [
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133002.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133010.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133028.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133110.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133127.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133206.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133217.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133222.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133229.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133232.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133235.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133238.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133241.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133254.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133303.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133309.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133312.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133314.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133317.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133320.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133331.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133334.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_133338.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_154408.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_154417.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_154519.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_154541.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/20250225_154555.jpg'
            ],
            video: 'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 78/TLC 78.mp4',
            featured: true,
            description: 'Versatile armored SUV for various security applications'
		}
    ],

    // Cash in Transit Category
    'cash-transit': [
        {
                    id: 'tlc-79-moneybox',
        name: 'Toyota Land Cruiser 79 Money Box',
            category: 'cash-transit',
            categoryDisplay: 'Cash in Transit',
            thumbnail: 'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/TLC 79 Money Box-White-thumbnail.png',
            images: [
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151213.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151222.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151236.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151239.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151242.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151245.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151247.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151254.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151309.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151314.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151321.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151324.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151341.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151344.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151351.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151354.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151358.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151401.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151404.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151410.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151417.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250218_151420.mp4',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250219_155804.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250219_155821.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250219_155833.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250219_155945.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250219_155948.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250219_155954.jpg',
                'assets/images/All Vehicles/cash in transit/TLC 79 Money Box-White/20250219_160010.jpg'
            ],
            featured: true,
            description: 'Secure cash transportation vehicle with advanced security features'
        }
    ],

    // Pickup Category
    truck: [
        {
            id: 'toyota-tlc79',
            name: 'Toyota Land Cruiser 79',
            category: 'truck',
            categoryDisplay: 'Pickup',
            thumbnail: 'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/Toyota Land Cruiser 79-thumbnail.png',
            images: [
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_103220.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_103253.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_103317.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_103351.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_103418.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_103510.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105537.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105541.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105551.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105556.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105611.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105616.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105625.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105629.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105637.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105644.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105650.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_105705.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_110823.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/20250222_110831.jpg',
                'assets/images/All Vehicles/Armored Pickup Trucks/Toyota Land Cruiser 79/TLC 79 DOUBLE CABIN.mp4'
            ],
            featured: true,
            description: 'Robust armored pickup truck for heavy-duty security operations'
        },
        {
            id: 'toyota-hilux',
            name: 'Toyota Hilux',
            category: 'truck',
            categoryDisplay: 'Pickup',
            thumbnail: 'assets/images/All Vehicles/Pick-up/toyotahilux_thumbnail.png',
            images: [
                'assets/images/All Vehicles/Pick-up/IMG-20250320-WA0035.jpg',
                'assets/images/All Vehicles/Pick-up/IMG-20250320-WA0036.jpg',
                'assets/images/All Vehicles/Pick-up/IMG-20250320-WA0037.jpg',
                'assets/images/All Vehicles/Pick-up/IMG-20250320-WA0046.jpg',
                'assets/images/All Vehicles/Pick-up/IMG-20250320-WA0048.jpg',
                'assets/images/All Vehicles/Pick-up/IMG-20250320-WA0049.jpg',
                'assets/images/All Vehicles/Pick-up/IMG-20250320-WA0050.jpg'
            ],
            video: null,
            featured: true,
            description: 'Versatile armored Toyota Hilux pickup ideal for secure transport and utility operations in challenging environments'
        }
    ],

    // Sedan Category
    sedan: [
        {
            id: 'toyota-camry',
            name: 'Toyota Camry',
            category: 'sedan',
            categoryDisplay: 'Armored Sedan',
            thumbnail: 'assets/images/All Vehicles/Sedan/Toyota Camry/Camry_thumbnail.png',
            images: [
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_160929.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_160935.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_160944.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_160952.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161001.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161009.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161026.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161035.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161039.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161048.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161057.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161102.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161109.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161111.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161123.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161127.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161132.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161139.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161144.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161148.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_161213.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162307.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162312.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162318.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162325.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162331.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162335.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162341.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162353.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162401.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162611.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162613.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162630.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162635.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162643.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162654.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162659.jpg',
                'assets/images/All Vehicles/Sedan/Toyota Camry/20241208_162703.jpg'
            ],
            video: null,
            featured: true,
            description: 'Premium armored sedan combining reliability with advanced security features',
            specifications: {
                'YEAR': '2024',
                'MAKE': 'Toyota',
                'MODEL': 'Camry',
                'BODY': 'Sedan',
                'ARMOR LEVEL': 'B6+',
                'TRANSMISSION': '8-Speed Automatic',
                'ENGINE': '3.5L V6',
                'HORSEPOWER': '301 HP',
                'DRIVETRAIN': 'FWD',
                'DIMENSIONS (MM)': '4885 x 1840 x 1445',
                'WHEELBASE (MM)': '2825',
                'SEATING CAPACITY': '5',
                'FUEL CAPACITY': '60L',
                'AVAILABILITY': 'In Stock'
            }
        }
    ],
    limousine: [],
    
    // Armored VIP Category
    vip: [
        {
            id: 'range-rover',
            name: 'Armored Range Rover',
            category: 'vip',
            categoryDisplay: 'Armored VIP',
            thumbnail: 'assets/images/All Vehicles/Armored VIP/Range Rover/Rangerover_thumbnail.png',
            images: [
                'assets/images/All Vehicles/Armored VIP/Range Rover/1.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/2.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/2.1.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/3.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/4.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/5.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/5.1.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/6.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/7.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/8.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0070.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0072.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0073.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0074.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0075.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0076.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0077.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0078.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0083.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0085.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0088.jpg',
                'assets/images/All Vehicles/Armored VIP/Range Rover/IMG-20250113-WA0089.jpg'
            ],
            video: 'assets/images/All Vehicles/Armored VIP/Range Rover/WhatsApp Video 2025-02-26 at 10.11.36_e5a8ca17.mp4',
            featured: true,
            description: 'Luxury armored Range Rover for VIP protection with premium features and advanced security'
        },
        {
            id: 'land-rover',
            name: 'Armored Land Rover',
            category: 'vip',
            categoryDisplay: 'Armored VIP',
            thumbnail: 'assets/images/All Vehicles/Armored VIP/Land Rover/Landrover_thumbnail.png',
            images: [
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172240.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172301.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172325.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172336.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172345.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172352.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172407.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172415.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172427.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172433.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172439.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172453.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172503.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172509.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172518.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172525.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172536.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172538.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172543.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172555.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172602.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172616.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172620.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172637.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172720.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172848.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_181334.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_181425.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_181915.jpg',
                'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_181918.jpg'
            ],
            video: 'assets/images/All Vehicles/Armored VIP/Land Rover/20250810_172910.mp4',
            featured: true,
            description: 'Premium armored Land Rover for VIP protection with exceptional luxury and advanced security features'
        },
        {
            id: 'maybach-s580',
            name: 'Mercedes-Maybach S-Class S 580',
            category: 'vip',
            categoryDisplay: 'Armored VIP',
            thumbnail: 'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/Maybach S-Class S 580_thumbnail.png',
            images: [
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_134925.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_134941.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_134956.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135012.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135030.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135043.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135055.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135120.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135123.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135131.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135134.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135204.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135214.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135218.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135228.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135231.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135315.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135331.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135727.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135730.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135732.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135734.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135736.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135738.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135741.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135742.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135745.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135747.jpg',
                'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135749.jpg'
            ],
            video: 'assets/images/All Vehicles/Armored VIP/Maybach S-Class S 580/20250224_135351.mp4',
            featured: true,
            description: 'Ultimate luxury and security in the Mercedes-Maybach S-Class S 580 armored vehicle'
        }
    ],

    'special-purpose': []
};

// Helper functions
function getAllVehicles() {
    const allVehicles = [];
    Object.values(vehiclesDatabase).forEach(category => {
        allVehicles.push(...category);
    });
    return allVehicles;
}

function getVehiclesByCategory(category) {
    return vehiclesDatabase[category] || [];
}

function getFeaturedVehicles() {
    return getAllVehicles().filter(vehicle => vehicle.featured);
}

function getVehiclesByCategories(categories) {
    if (categories.includes('all')) {
        return getAllVehicles();
    }
    
    const vehicles = [];
    categories.forEach(category => {
        if (vehiclesDatabase[category]) {
            vehicles.push(...vehiclesDatabase[category]);
        }
    });
    return vehicles;
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        vehiclesDatabase,
        getAllVehicles,
        getVehiclesByCategory,
        getFeaturedVehicles,
        getVehiclesByCategories
    };
} 