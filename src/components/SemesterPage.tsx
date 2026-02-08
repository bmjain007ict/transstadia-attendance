import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Users, ExternalLink } from 'lucide-react';

const SemesterPage: React.FC = () => {
  const { schoolId, programId, semester } = useParams<{ 
    schoolId: string; 
    programId: string; 
    semester: string; 
  }>();

  const schoolColors = {
    management: 'blue',
    sports: 'green',
    'computer-science': 'orange'
  };

  const color = schoolColors[schoolId as keyof typeof schoolColors];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700',
      green: 'from-green-500 to-green-600 hover:from-green-600 hover:to-green-700',
      orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700'
    };
    return colorMap[color as keyof typeof colorMap];
  };

  const getSubjects = () => {
    const subjectMap = {
      management: {
        bba: {
          'semester-2': [
            'Business Statistics',
            'Corporate & Mercantile Law',
            'Macro-Economics',
            'Financial Accounting - II',
            'Current Affairs',
            'Indian Constitution',
            'Foundation Course',
            'Computer Proficiency',
            'Professional English & Communication',
            'Basics of Anatomy, Kinesiology and Physiology',
            'Introduction to Algorithms'
          ],
          'semester-4': [
            'Corporate Finance',
            'Organizational Behavior',
            'Strategic Management',
            'Indirect Taxation',
            'Digital Marketing & E-Commerce Fundamentals',
            'Computer Proficiency',
            'Professional English & Communication',
            'Indian Knowledge System',
            'Sports Policy, Governance and Law',
            'Introduction to Web Designing'
          ],
          'semester-6': [
            'Project Management',
            'Security Analysis & Portfolio Management',
            'Corporate Accounting',
            'Goods and Service Tax',
            'Brand Management',
            'Service Marketing',
            'People Analytics',
            'Performance Management',
            'Sports Analytics and Technology',
            'Introduction to Database Management System'
          ]
        },
        bcom: {
          'semester-2': [
            'Business Statistics',
            'Corporate & Mercantile Law',
            'Macro-Economics',
            'Financial Accounting - II',
            'Current Affairs',
            'Indian Constitution',
            'Foundation Course',
            'Computer Proficiency',
            'Professional English & Communication',
            'Basics of Anatomy, Kinesiology and Physiology',
            'Introduction to Algorithms'
          ],
          'semester-6': [
            'Project Management',
            'Corporate Accounting',
            'Goods and Service Tax',
            'Merger & Acquisitions',
            'Security Analysis & Portfolio Management',
            'Service Marketing',
            'Introduction to Database Management System'
          ]
        }
      },
      sports: {
        'bsc-sm': {
          'semester-2': [
            'Ethics and Contemporary Issues in Sports',
            'Introduction to Physical Education',
            'Sports Organization and Administration',
            'Introduction to Sports Science',
            'Sustainable Development Goal and Legacy Planning',
            'Professional Skills and Business Etiquette',
            'Foundation Course',
            'Computer Proficiency',
            'Professional English & Communication'
          ],
          'semester-4': [
            'Economics of Gaming and Gambling',
            'Grassroot Sports',
            'Introduction to Sports Medicine',
            'Fan Engagement',
            'Role of EQ in Sports',
            'Challenges and Growth in Family Business',
            'Introduction to Web Designing',
            'Computer Proficiency',
            'Professional English & Communication',
            'Indian Knowledge System'
          ],
          'semester-6': [
            'Research Project',
            'Athlete Management in Sport & Business',
            'Data Analytics',
            'Sports Media',
            'Business Plan',
            'Introduction Database Management System'
          ]
        },
        'msc-sem': {
          'semester-2': [
            'Sports Business Management',
            'Sports Event Management and Planning',
            'Sports Law and Administration',
            'CSR in Sports',
            'Group Project II',
            'Sports Innovation and Entrepreneurship',
            'Professional Athlete Management'
          ],
          'semester-4': [
            'Sports Entrepreneurship',
            'Athlete Management and Business',
            'Sports Analytics',
            'Sportainment',
            'Sports Tourism',
            'Dissertation',
            'CSR in Sports',
            'Psychology for Wellness'
          ]
        }
      },
      'computer-science': {
        'bsc-cs': {
          'semester-2': [
            'Mathematics-II',
            'Object Oriented programming using Java',
            'Fundamentals of Database Management System',
            'Data Structures and Algorithms Using C',
            'Environment, Sustainability & Climate Change',
            'Basics of Anatomy, Kinesiology and Physiology',
            'Corporate Skills & Business Etiquettes',
            'Foundation Course',
            'Computer Proficiency',
            'Professional English & Communication'
          ],
          'semester-4': [
            'Computer Architecture',
            'Object Oriented programming using Java',
            'Software Engineering',
            'Theory of Computation',
            'Deep Learning',
            'Family Business Challenges Management',
            'Computer Proficiency',
            'Professional English & Communication',
            'Indian Knowledge System'
          ],
          'semester-6': [
            'Major Project',
            'Introduction to Computer Vision',
            'Data Visualization with Power BI',
            'Sports Analytics and Technology',
            'Business Plan',
            'Cryptography and Network Security'
          ]
        },
        bca: {
          'semester-2': [
            'Mathematics-II',
            'Object Oriented Programming with C++',
            'Fundamentals of Database Management System',
            'Data Structures and Algorithms Using C',
            'Environment, Sustainability & Climate Change',
            'Basics of Anatomy, Kinesiology and Physiology',
            'Corporate Skills & Business Etiquettes',
            'Computer Proficiency',
            'Professional English & Communication',
            'Foundation Course'
          ]
        }
      }
    };

    return subjectMap[schoolId as keyof typeof subjectMap]?.[programId as string]?.[semester as string] || [];
  };

  const subjects = getSubjects();

  // Course-specific Google Sheets links
  const getGoogleSheetUrl = (subjectName: string) => {
    const sheetUrls = {
      management: {
        bba: {
          'semester-2': {
            'Business Statistics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQltZCr17QoJjbpXuWg7mwsxs-1QONSTfhJkUT8RxB7XshlhS82-E09alLV9HaNiE2-6WDVmu2He_dR/pubhtml',
            'Corporate & Mercantile Law': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRaC322cPqAmOjGTt8ZShJV_NcvHPuHwzgz0vSpdr0I_CdF1SZkxkwmmddprZ-k_uLaEhPYOAZAMWao/pubhtml',
            'Macro-Economics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTxGLnQLQ_g_Y8Ytm7-erIWhp6eOXVGUgFy2CR_z-gFcXYNBidFp7XgBJLw57mYatAWxQRbE1mL_j9R/pubhtml',
            'Financial Accounting - II': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSt1NWeJgPMhJc97mL1HIo-3fwFwbybmQFI-82sFMtD7mt7HgZkp_AARAZRotmxgDwNYwjdW7_EiZQ5/pubhtml',
            'Current Affairs': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSx9T5OEvuoVRKSiK1OTLpxW9x-M2KFcWJzqRcINyQnBjp1ccBq1wKrTJvrfQ0KWDtqLoRF0n3ie3hl/pubhtml',
            'Indian Constitution': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTn9DJhWlKBhFutXSI5WMGb6_GP5jSyAmdLXRrbFtNh1H88MLM4j-oWBgvNErJP8-R9YXCGToqBj86o/pubhtml',
            'Foundation Course': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRP6UXE1quY0Pz4bhRPC4L2cKbSYO9JN-dVcMVsk8JXayj2DXCTiUrlLZUjPtPkBWBBZvlX-C2drH8K/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTk7QcmFyA0WGKfC-KPyFiFsqhLYwJIttlNADxpe6Aotcfcf6B_TPv006D7zRn46phr_kvufEQKTCwL/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQeQTrxu-E6NQ4ONxEkEQeVuDk4_j9NgAuWlupxhVyqWYIruUfN5Q-XQO80qSW6nDhMxEu5Cr7z_Zwa/pubhtml',
            'Basics of Anatomy, Kinesiology and Physiology': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTmFOLU_bsXjW6kD4Mfbut4NTtuUNIf5wKl4kG9gC0zyxT4EGDhALIl5UFDzkBIRkekUgu1VIKwi28K/pubhtml',
            'Introduction to Algorithms': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRjPRWj3p_W74sJTpjrvby5QTLOUiU0EA9zL-jfbnoE8QS1Lo1i69c8n6hrP9HAvZHMDhbyuVu9vpL2/pubhtml'
          },
          'semester-4': {
            'Corporate Finance': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ3kqRmEudzecBNyGzPSvtq6jD_jgbKa9vk7tnbfFW2WnIFCmsUgkjVrYu1cNON0EfoVJv3EMZ6D36n/pubhtml',
            'Organizational Behavior': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR9xOu8pO96wvOP0mRhPgdavr_08cpiyUo0DFuHULwx6hZGyrifHc3oepv0mKf04tRk6zb33eeDUdx3/pubhtml',
            'Strategic Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQasvT7cBFF-ucKerAG6zYg6OzG6I9A3xoNYbPWXotpfSK5atgK4_XVxXKPM86_mMc7iKe8fqFne28A/pubhtml',
            'Indirect Taxation': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ4_FiG-N_uAc5N1mkWs7NOmqN_qAB3zQrLf8fjlLTf_wmC20Vw5JwSmKErsTZrxEvvDFtb8wxr3elN/pubhtml',
            'Digital Marketing & E-Commerce Fundamentals': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS2hzaLJgiHd8ZQbA0VKahuU5nmtfoGzYM1sTlJrjcs9aqmp68CiwxrtPMZcN3MM8ioNFqbu21ON3w4/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSSkxdcDbO9me0hOt_A4wH6JS_OeRmh6YbCux6KJiMejZCzJXirkpDSjH9WAI-e-1gHmj_KJ9uijidM/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTpbbVWPtJmpPdbzGT7Zw3O_nKlDrGSAsv69n9ryK752SFWP1laMZsosaCcloqTtN9rJaXloU1HsYVm/pubhtml',
            'Indian Knowledge System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRkwTeXXwLxgyyfRMvMDiff46r_6_kW3yIF4V40rggJTx_U7PLzrtMkiVX5S2dtvR5J3u882JecFwmx/pubhtml',
            'Sports Policy, Governance and Law': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRI9EXRVIhBuDANN7sMEO2Jr7WuAq4CWeBTL9aAyJpVn998AajEqJiLv7b6mqN9mflap8G46DDqlrHt/pubhtml',
            'Introduction to Web Designing': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSAMPatjEulaMj1BUzm7eySHP5qRijJwjA_PhfmP7KM2geWIyZFhRD42PjIYLF-ss0OHiiwqbYaR3IQ/pubhtml'
          },
          'semester-6': {
            'Project Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vReTlchC7KbjrmnN15V7nuP0UVIUsz6UIFj1Fymd7XeqMje-D6r-2tX9yxdYGRpwvYD-SgrLASaBx86/pubhtml',
            'Security Analysis & Portfolio Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSZ42Kondc-Pye6jNe8C_sCA1XfdpXnhMmrzj6IUWIJJnNpnuSwcHVG5PRH_vdQZ39KJjlUO4LPd0Ca/pubhtml',
            'Corporate Accounting': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQwjPbWCvIHBBsjk2IGtQUmh9ps6aApm7pzHRsW8AnxchzDsRQ2vvpMPufv8Dg5K7WytzAjJ_4_muD5/pubhtml',
            'Goods and Service Tax': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSxShQRUyeIBCzPihyPdcGSKIKNATBT5X5gi1u7gh4LsuX4_5_06zYjmPPSUTkkyMTE_h1y0vjcms1e/pubhtml',
            'Brand Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQxTBUzCVD8fzc_U8nDGvwLKJ1JfHaF20lH0FIsx2nfV6DUbQ851-b_HXOvABxGgkPzaAzTQqTPw7qH/pubhtml',
            'Service Marketing': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQRpwcWMM7RVe8MHCGYhHFDxcb0UrC3IkvMLaD8wnX1yXxqy91ddhlEo5iTeMuScjesewAVgq2vAAoT/pubhtml',
            'People Analytics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQfzb0PCpk6EJUB26wXbNrsBLMPTfQ1V3chjHqZx-r4fgUXQdc9cOnskycc1pMMOQgFJ-5XlVTy9jUI/pubhtml',
            'Performance Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQGNCefXgEoGIiEZN7zYJiUABonrXw9aaLOi7ThJ1PsAUGIt3qTNp_J3Pp9jzSIEi7cfJkn3nsK-K66/pubhtml',
            'Sports Analytics and Technology': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSV7hh5FPSgtgepzMCWoe92gJ4VtP4jnO0n6VPgPGubUyUfFF0Tt0Oy3sztIkY69OM_gCyYGoyaU__x/pubhtml',
            'Introduction to Database Management System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ6TMtoqRV1VArn8YpAIKE8TPs0MdiH40KLGyr5aK95YKs2V6_zIgmivkGJi1-9fpZLyAKbxvPRGl4l/pubhtml'
          }
        },
        bcom: {
          'semester-2': {
            'Business Statistics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQltZCr17QoJjbpXuWg7mwsxs-1QONSTfhJkUT8RxB7XshlhS82-E09alLV9HaNiE2-6WDVmu2He_dR/pubhtml',
            'Corporate & Mercantile Law': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRaC322cPqAmOjGTt8ZShJV_NcvHPuHwzgz0vSpdr0I_CdF1SZkxkwmmddprZ-k_uLaEhPYOAZAMWao/pubhtml',
            'Macro-Economics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTxGLnQLQ_g_Y8Ytm7-erIWhp6eOXVGUgFy2CR_z-gFcXYNBidFp7XgBJLw57mYatAWxQRbE1mL_j9R/pubhtml',
            'Financial Accounting - II': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSt1NWeJgPMhJc97mL1HIo-3fwFwbybmQFI-82sFMtD7mt7HgZkp_AARAZRotmxgDwNYwjdW7_EiZQ5/pubhtml',
            'Current Affairs': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSx9T5OEvuoVRKSiK1OTLpxW9x-M2KFcWJzqRcINyQnBjp1ccBq1wKrTJvrfQ0KWDtqLoRF0n3ie3hl/pubhtml',
            'Indian Constitution': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTn9DJhWlKBhFutXSI5WMGb6_GP5jSyAmdLXRrbFtNh1H88MLM4j-oWBgvNErJP8-R9YXCGToqBj86o/pubhtml',
            'Foundation Course': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRP6UXE1quY0Pz4bhRPC4L2cKbSYO9JN-dVcMVsk8JXayj2DXCTiUrlLZUjPtPkBWBBZvlX-C2drH8K/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTk7QcmFyA0WGKfC-KPyFiFsqhLYwJIttlNADxpe6Aotcfcf6B_TPv006D7zRn46phr_kvufEQKTCwL/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQeQTrxu-E6NQ4ONxEkEQeVuDk4_j9NgAuWlupxhVyqWYIruUfN5Q-XQO80qSW6nDhMxEu5Cr7z_Zwa/pubhtml',
            'Basics of Anatomy, Kinesiology and Physiology': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTmFOLU_bsXjW6kD4Mfbut4NTtuUNIf5wKl4kG9gC0zyxT4EGDhALIl5UFDzkBIRkekUgu1VIKwi28K/pubhtml',
            'Introduction to Algorithms': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRjPRWj3p_W74sJTpjrvby5QTLOUiU0EA9zL-jfbnoE8QS1Lo1i69c8n6hrP9HAvZHMDhbyuVu9vpL2/pubhtml'
          },
          'semester-6': {
            'Project Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTP0Du8Yc_TduGkspSNs9Uzowq4ULSWKUZYZmU6J9EB19TAOjQIsvGpfv3BmLmeJ7zMIgFb0B-wD-TG/pubhtml',
            'Corporate Accounting': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQpL0BRiJrWcA2akt0QVfEyYOxHOL7Onai3gd_fdh1qb9zh0KSZxBBrXyScDAwKaFUa7IjvHSM0lIAJ/pubhtml',
            'Goods and Service Tax': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQdc8bQtvRjmZYaiu9Zh03Wp0OHT16E1OLRsEs57bQ45L6Ho07WwUktZ90PMLY97TU8GnvbJVbSlYtB/pubhtml',
            'Merger & Acquisitions': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTUuQ3SVBjxwNfSi5yn2DByRkCALRbdVgQB0EZuUxsEN41aaJpHVmGkD9zA3xqc0VkiVgJ0dDx5xApK/pubhtml',
            'Security Analysis & Portfolio Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTvQjm5Sr580fzgEHBpwhtr-u3eEEsvSbG2LHf_cx2KRxZKIWd0q5gKkicW-wzK2y_YuziKtkGwCcuq/pubhtml',
            'Service Marketing': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRUgML7dftAh2WelXVahXdVq257phtNwHbVKdA3WieXjaTf5nVO56MsxnSdlql6B-qo-c0eV0nLVlH2/pubhtml',
            'Introduction to Database Management System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRg5wLPejhTQh2IkqozlMqdBl7Xm-5BENA-QxE-JR2lrFEcR2m39E86XFL9oBkxuwA14Gub-4X569q7/pubhtml'
          }
        }
      },
      sports: {
        'bsc-sm': {
          'semester-2': {
            'Ethics and Contemporary Issues in Sports': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQQfetLeyhYtGYj21KGfdyvIsCBStF17OKHP2vNvV86O9n9Y_KnWQUYwNN9_n8zvnpUaVdHcXMWgGdo/pubhtml',
            'Introduction to Physical Education': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT6PrlqtDCT-4rk1czyDjbbLP3GN7aR-4iBNQtuOfBwsPXOSEBCFT0-3ZQ4z6FY6-lBCxMrKT-mnjK8/pubhtml',
            'Sports Organization and Administration': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRbKegA5Eqdkrfl_Rql3ZFAOvmkOZzB9UCUEHYdcY3X_EHSjg4u9EDJIlAM1zfQ-TnDeYvoSBsRrO3g/pubhtml',
            'Introduction to Sports Science': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRnVsE0tRxpCZgH6Wosqdn3UT6GzcRF6v0a6VzFnSSLxifGHJpAV6E0p0hb2SW1TTVVBDlnYQuVPIGW/pubhtml',
            'Sustainable Development Goal and Legacy Planning': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT5DolRe-pg41c80YUnmP3XlEoQPhRgDasfmImTb-e5r3Mevu3BFIcLyFLfMa9mGo8eCh0ely4nB1mw/pubhtml',
            'Professional Skills and Business Etiquette': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRK2Is_p8O3xuBtCk7IQQfUE7efs4UTHxKV6pSykPIS_ASUlcbW9g0mYGtlojzSdp3uF6R4QeA1BNMe/pubhtml',
            'Foundation Course': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTuU6oRV0v6B7b1qh_qfPhujCDS2V3mXK8SL5iEoNu7pCeJLcLiyty1_yEtkLyxxZ4Rj6eppkDILpvu/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR5pNVUZy0t7b2uL2UZ4z2BxTi-UHWA4CRETKenCyHyd5tWB-fwnkeKuhdW5LEzBui91ykFhqRvAr7N/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQs1r-ZugaPCnqMuVR6cibcdmZgxcQ5YIZOUc9Ef75JVxrpZqoLngO9LLWukkOKHttrf26s_g34fcmt/pubhtml'
          },
          'semester-4': {
            'Economics of Gaming and Gambling': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ7BEvasgHj6wxfqAfbZVNlGkRAj_yJQpMdHLzePwj2xed4dG8-Vph2UJrWm8afs1Qmyo7CZ05w7Rhy/pubhtml',
            'Grassroot Sports': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQxdIJnVMl_wIkkJZXQODQGN-25tuip9Ai-3rvJYF6QuBRjcIAqHtXNm0M1bDg_smm3v8hCTguvvRPi/pubhtml',
            'Introduction to Sports Medicine': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQIIiRsoFIR-zcOnUox344wCYbB3SVT6hH8DgBek_Tl9VD1xtLEg-DXCNbSwedJah5BdsIIEfEs8z94/pubhtml',
            'Fan Engagement': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQxP0vQez8EWe2_7lqYS3nJ1pgkZrKsBN5ju1ox7g2WSVqnQlm-UITp9j7dsxbAOsM194amJcQaQW7o/pubhtml',
            'Role of EQ in Sports': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR6CRgpF_W69_5jaKYaZJ-pI69hYEXEMrlLTA37ycTNsELESzDTH7LLcTuKgZP5WLSwD1hZpOSEQLQb/pubhtml',
            'Challenges and Growth in Family Business': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQO6yTZmHtChPdVNEIRk8PrmFpc8kK9pRUc0ebPi79_zIjD5PuPQSQaF_KAf2kZDuT2HiqdlTu7nTln/pubhtml',
            'Introduction to Web Designing': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRsJzn6irbLQKXptj2uRuuD5jXJQSmG4z1tugWcxNfrwtbH9Bo2QhGACVFcoWdygX6l4i4YEXq2mveN/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRw_J9K7_DtPqbMAv64qms2y3KG2I8T0116AxEDx11LMPq9oBg2uWZznbNZjoZgDIG7ANczhZukFpXc/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTrTM275fTK1eT7Qh62ydTSXqHhWzYLCMBtJwJ3KLKNmq2Tp-JbCMkldP48l534E5dyVtsKDIQYQrCL/pubhtml',
            'Indian Knowledge System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSr8DVaDl1qC1y_Z_YYke_uKRMMTXePng-cNGE2yA6AsWWxUrXIubL8kiroNucii2W4uBUNu6G1IHDr/pubhtml'
          },
          'semester-6': {
            'Research Project': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRH0VoQxCxRUxa0KB8ADowPsyRDIBJrnaXZiLBnMCsMTJprYO86G-MEC4juxkhxYprsbPm_KtO7GOHZ/pubhtml',
            'Athlete Management in Sport & Business': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRsnSXdiwa5dqVmVVayJfGqF18QfRQPklZcIEBc1xeLBtLswb-6zgKUPEk5vQYuGcLsSCFU__-kfVOc/pubhtml',
            'Data Analytics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTXn5632bNMwXMkQWs1xSWRW3wcd-OdHSVpPm1CKW6h4EtiLI-Q5F7KwhyQx8F3qopQd-1aoHwkOKjv/pubhtml',
            'Sports Media': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRlh-BhWaw4Ei8VYCLMXj2wKL8PXVIuaNdL8jm6HEmU5F-M6PNOY4EXI9Lm6yBExvaf4LZ6lc0jj6FC/pubhtml',
            'Business Plan': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ_w8v42t0M_yrPDFzyJ8unVYscnwGuV_PrUhGferbv68tMiVqurrQVOtrrBgl_6WHofDGDabCFBLZl/pubhtml',
            'Introduction Database Management System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQgMs_hB888J5I6aHktzjKSzeL5bilo0t935P2zOnlBMpsvUBYxuuBR-PeViYHeMeGyaKA05TjG4BX8/pubhtml'
          }
        },
        'msc-sem': {
          'semester-2': {
            'Sports Business Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRtrmxat7RzSeNTgWb2qoYpJl2Ohk5X600vzB772p4VTavY8AqSyGRMUOKhRFjKrON90yTKkxHmCjuH/pubhtml',
            'Sports Event Management and Planning': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR_owO_ZyeWnOQ4xN3cnGl06eY_Pk1W_F6E0b0UL8lGVWLQy2b87re79e_9qEC6NCrC4XIYne-70moY/pubhtml',
            'Sports Law and Administration': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQDPImN5aZOn_IfPKCaeeNDfBlYBzOpQTy2GOlPpJCkClojS92W-cTRNY6ikp1ITxwFCyog2gxoiUw5/pubhtml',
            'CSR in Sports': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR5MLL5UGCb3SnkKJMCVKxN8JgC5JvM9lKVP2-LIxhkrlI040z7r2dJy5a6yHBcmfPnLEfXzwIeeqcI/pubhtml',
            'Group Project II': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSdMoNzCNWXnlcTcu3QI9ubA9RK-Z0xErDva7r_VHrHzzTH1MwIPRF-XD0WRipgNzJgb6vKL1k78U8Z/pubhtml',
            'Sports Innovation and Entrepreneurship': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQSUasMIsMJf7xl5mCIeArHW_HK8dcqifbFt5dVxNgo5yQwA6s-5bx84cg5O53xWieKcYtU8SaRO8AP/pubhtml',
            'Professional Athlete Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTWgSE9XJAcU8JTvVC1Er6071zAyYlnewAk_1cAiTlRItcroTKIPrG08ZV3aO3mGSxebc_VZ0XszQxT/pubhtml'
          },
          'semester-4': {
            'Sports Entrepreneurship': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTVSVp8v7EWD1dgXLYRFPPtTbWVHIuXwwt0UsBRYey82nWD5SUawiEOP0YIWiOg-k9v8jr8DmDcHDyS/pubhtml',
            'Athlete Management and Business': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSdjKyG8qCUEsWMb_2jOagXGyHgkBqRvhtfcx_zk_w976wuHH1SEpklvVxvRp7lbLfxjYf7Q1PNfJs_/pubhtml',
            'Sports Analytics': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQXQolrlLm5EqXIYEXjrav38MhAn4OnLB1S8YDPE1T0o2oxy3ssYCrXTYSHXW8fYB-7W0eObNrQluSo/pubhtml',
            'Sportainment': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQqNaTFB37_r5lRPUt5LQFB8bv_u2T0-c89ykLuwcAvNe5gvSWYTtC-YwEtniy0MpTXUX2Cg612ejcS/pubhtml',
            'Sports Tourism': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQLpZDhsSYKUFy8Ald_XHEgHFMdr445RIZc8hlCmfNdgQNrGLVdWwEnd_5JYlVYizeYg6TFOxHl0kIe/pubhtml',
            'Dissertation': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTnFICU2SKXOV13BjJxBXmLkiJ_IwAVozUrg0VKSGjTAq3MHYg0A5StfpEPI49Hz5Zs_-no4hNStmJm/pubhtml',
            'CSR in Sports': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQRJdqRW86h72z8jakgIwEmhx401gwLbTkX6bAyJP0zzsfd_SrdhBYQYBVdjxNLDZixx9IDaw6hrpi5/pubhtml',
            'Psychology for Wellness': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTeCIjk_SJDmAQp5q3v12Bnsb2eKs0fIFbwlfrarwbug4V1mCScynlI4GNhj4j1QDKt0J8GcJ5UJcma/pubhtml'
          }
        }
      },
      'computer-science': {
        'bsc-cs': {
          'semester-2': {
            'Mathematics-II': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTaa5Vh5mKsos81FNIFSxokAM9zaDZaUNCXuAGpadKjiR3pEfdM8OSDxvAxQMiRQMqSF_zqFoJJcDj2/pubhtml',
            'Object Oriented programming using Java': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT_XJKCWns5FFsGM6eCt2Xn9uD1jW4kVS9CrYC1TLDsasLdsE9KUlLsfcyBYJxDfwa6K-4aavoRmg5x/pubhtml',
            'Fundamentals of Database Management System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQKHGchTFLqQn3rqqyBV4Qs0KtjB6D8fHUZvTKm_iD71a4u8xv4qOCKQlfW6P_dcsbWyC1syZDOPk0p/pubhtml',
            'Data Structures and Algorithms Using C': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSnhziA29ktpMZ5ryo11CDY1S_XsqD_LvAPIP1uZk6NTzUIh9e9zhCHNHPfYZEuZJ-dnhq_L83gd3kG/pubhtml',
            'Environment, Sustainability & Climate Change': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTgQQCfCXjZMI0dVFs_gonCsg3fAPYTLygN_uqPOOqIahYu-fj-PhMp-gFviU-Qvri4fQ6K6vY3Aa0-/pubhtml',
            'Basics of Anatomy, Kinesiology and Physiology': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQpVG9oCklVZg3WDCTnIglThuR_vN8aHImkmZ1ug9HupbuDbTS-Ewr74C2SFy3L8CfscmCKtubz5W2m/pubhtml',
            'Corporate Skills & Business Etiquettes': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSrBLVWk-4GNAgwQq5Mw-0gOMcBLhZrngtJsSa1Fnbh2UKPtNGQ4uSj-bOph1m2P6CXU4kAilrdkwpe/pubhtml',
            'Foundation Course': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTtpz8ay1Zn0yX9hHq8jgFg3q7_qVZ7tazHAzMMbxulc6VIrc1dz1gFpTRQ7fZNGKtp2mLsBhNTqBZa/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSI86NLVzv_kDUS2OsxqbU8wuNErl4ToSWCLrdWKQJNKmaEavbRaogIYpK83ltwvivXm5tSEnFp3i0U/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSwNetMxZ0PuqOKUHEAJ1rasEjRcWcEodNrG-gne_isAB9e3vrhCjtZ3XRE3ZFnH5y-J8_zNn8iitIF/pubhtml'
          },
          'semester-4': {
            'Computer Architecture': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGJ7MAB7_GzvhntxeHrAxr3vkQAOnk8B5ffWjT9Bn3fyQJgH3GEHKjcyuDlJnZRBF9NKnJVkJaL2-T/pubhtml',
            'Object Oriented programming using Java': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vToO-fu8q8RncSrvpdUVVJbxdjFXB79PogenOoqoftG_mBtVl0xo10ibAunBZzEOaWkHnaTTiNKtZGM/pubhtml',
            'Software Engineering': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT1569ZTpjAG3DGPWMHUbBVipB6BbXzZkhdMrR12rpgu32LF1iofnJI8wU3KI7yfKHSB3WYrfOif58_/pubhtml',
            'Theory of Computation': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQZUY3djmOEwRetjvhhSLv8o8UKRwj9SdDeWGQ3zaQx-V7SYho1GXX77uaD3i6O46CB2O7yDdi6Dw5_/pubhtml',
            'Deep Learning': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSmBIPsDqDl-V-Ywq_D40_iUbh52N3eSxN7w5LJlb-Vwtr0yFHUqUByZHRoOUMW_qa8j6hq1vDSM_o9/pubhtml',
            'Family Business Challenges Management': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSkXC9359lXrx6D3Htqs53g992KAW45q7r8S1taJp36bUEMXESJuyZfxL16C31VhB9RKiKuBGWO3kwf/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSnGKi5HMYT7GC5Nu_UlPm5d0813koP6a5NM0oofjcYAJGmr36o_uqXFSyv_FHRzJoE-3Wk_-7YyKlH/pubhtml',
            'Computer Proficiency':'https://docs.google.com/spreadsheets/d/e/2PACX-1vSicvlbR_G_DUp2ScO3J6_h5rH5gm2kJD2Ewgxqai5qA531_qokmiZHN75vV1c-uUVB1coTGswYjMWH/pubhtml',
            'Indian Knowledge System':'https://docs.google.com/spreadsheets/d/e/2PACX-1vTMP-4n77ZA6CwXD4VpsH-e4CzwcQfGRYA6yqx7KwVIhXzfpGt6Aq35waiXkdT5N5gS1QiO5tObNQf7/pubhtml'
          },
          'semester-6': {
            'Major Project': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQZdEAxjOsbhnBORjk70LucPvoCULb2YPMob3jagVJaazgA2qt985X19LL9CXoqUN3cRp-KmWxrWqIV/pubhtml',
            'Introduction to Computer Vision': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTJALHdSveop6SaOYjAhxqkMOGA3iMusRX7wCd90BZJG-uMboXC7u__Cfoi0aGoAywdo83oWvgs-Cc4/pubhtml',
            'Data Visualization with Power BI': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQ4rxUrnT2leklYctfwgiZ4h7qeN2J62ae48XEhTnE33MBf8B1L-ywvvtNqPHS-KMp2np6qnsHCkKkk/pubhtml',
            'Sports Analytics and Technology': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSSMKCS9-anjEJrBbNX91PyU0jvxvh_i4PA81bil3Z5VKEzfi7sJjReRHn4AwMCe98K4rVrecQfaHUX/pubhtml',
            'Business Plan': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTxNzIf97tKMYohtRzx21dKFT3LIpJL1r-tiTW5Ueg5elq9Kn45zMGtHvlq6CXW6oyHV7pRq4AOeyNt/pubhtml',
            'Cryptography and Network Security': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQODkkoMK0ca7Acl4byEFPZjsnFuaGdm6Q-q7xKlUYLd0awzSaTTeeV6QtGUdeVZKFcOUlSSDWHfR6o/pubhtml'
          }
        },
        bca: {
          'semester-2': {
            'Mathematics-II': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQSxBy_wlvF7V4REf-DWssgpAWWtERjqGWYFLRaG8Zt1bS1eAP3yzVlwJZ1Bm8FpTjbRdGH_M3UcRlN/pubhtml',
            'Object Oriented Programming with C++': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQWmlU4KuHHaZrrlpyAAmnocrhxwbFVOp4-KvkNpA5Lgv-jJmvWR334v2FRQhviYsgZwllnS9R5yRQf/pubhtml',
            'Fundamentals of Database Management System': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQKHGchTFLqQn3rqqyBV4Qs0KtjB6D8fHUZvTKm_iD71a4u8xv4qOCKQlfW6P_dcsbWyC1syZDOPk0p/pubhtml',
            'Data Structures and Algorithms Using C': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSnhziA29ktpMZ5ryo11CDY1S_XsqD_LvAPIP1uZk6NTzUIh9e9zhCHNHPfYZEuZJ-dnhq_L83gd3kG/pubhtml',
            'Environment, Sustainability & Climate Change': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTgQQCfCXjZMI0dVFs_gonCsg3fAPYTLygN_uqPOOqIahYu-fj-PhMp-gFviU-Qvri4fQ6K6vY3Aa0-/pubhtml',
            'Basics of Anatomy, Kinesiology and Physiology': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQpVG9oCklVZg3WDCTnIglThuR_vN8aHImkmZ1ug9HupbuDbTS-Ewr74C2SFy3L8CfscmCKtubz5W2m/pubhtml',
            'Corporate Skills & Business Etiquettes': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSrBLVWk-4GNAgwQq5Mw-0gOMcBLhZrngtJsSa1Fnbh2UKPtNGQ4uSj-bOph1m2P6CXU4kAilrdkwpe/pubhtml',
            'Computer Proficiency': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSI86NLVzv_kDUS2OsxqbU8wuNErl4ToSWCLrdWKQJNKmaEavbRaogIYpK83ltwvivXm5tSEnFp3i0U/pubhtml',
            'Professional English & Communication': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSwNetMxZ0PuqOKUHEAJ1rasEjRcWcEodNrG-gne_isAB9e3vrhCjtZ3XRE3ZFnH5y-J8_zNn8iitIF/pubhtml',
            'Foundation Course': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTtpz8ay1Zn0yX9hHq8jgFg3q7_qVZ7tazHAzMMbxulc6VIrc1dz1gFpTRQ7fZNGKtp2mLsBhNTqBZa/pubhtml'
          }
        }
      }
    };

    return sheetUrls[schoolId as keyof typeof sheetUrls]?.[programId as string]?.[semester as string]?.[subjectName] || 'https://docs.google.com/spreadsheets/create';
  };
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <Link 
              to={`/school/${schoolId}/${programId}`}
              className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 mr-2" />
              Back to Program
            </Link>
          </div>
          <div className="text-center mt-4">
            <h1 className="text-3xl font-bold text-gray-800 capitalize">
              {semester?.replace('-', ' ')}
            </h1>
            <p className="text-gray-600 mt-2">Select a subject to track attendance</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Cumulative Attendance Button */}
        <div className="mb-8 text-center">
          <Link
            to={`/school/${schoolId}/${programId}/${semester}/cumulative-attendance`}
            className="inline-block transform transition-all duration-300 hover:scale-105"
          >
            <div className={`bg-gradient-to-r ${getColorClasses(color)} text-white px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300`}>
              <span>View Cumulative Attendance</span>
            </div>
          </Link>
        </div>

        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => (
            <a
              key={index}
              href={getGoogleSheetUrl(subject)}
              target="_blank"
              rel="noopener noreferrer"
              className="group block transform transition-all duration-300 hover:scale-105"
            >
              <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
                <div className={`bg-gradient-to-r ${getColorClasses(color)} p-4 text-white`}>
                  <div className="flex items-center justify-between mb-2">
                    <BookOpen className="w-6 h-6" />
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 text-center mb-3 leading-tight">
                    {subject}
                  </h3>
                  <div className="text-center">
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                      Google Sheets
                    </span>
                  </div>
                </div>
                
                <div className="px-6 pb-6">
                  <div className={`bg-gradient-to-r ${getColorClasses(color)} text-white text-center py-2 rounded-lg font-semibold group-hover:shadow-lg transition-all duration-300`}>
                    Open Attendance Sheet
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SemesterPage;