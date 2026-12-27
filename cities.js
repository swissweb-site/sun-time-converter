// Cities from GeoNames (https://www.geonames.org/), CC BY 4.0. Largest first.
// Each line: name|country|latitude|longitude|index in zones
var SUN_CITIES = {
  zones: ["Africa/Abidjan", "Africa/Accra", "Africa/Addis_Ababa", "Africa/Algiers", "Africa/Asmara", "Africa/Bamako", "Africa/Bangui", "Africa/Banjul", "Africa/Bissau", "Africa/Blantyre", "Africa/Brazzaville", "Africa/Bujumbura", "Africa/Cairo", "Africa/Casablanca", "Africa/Conakry", "Africa/Dakar", "Africa/Dar_es_Salaam", "Africa/Djibouti", "Africa/Douala", "Africa/El_Aaiun", "Africa/Freetown", "Africa/Gaborone", "Africa/Harare", "Africa/Johannesburg", "Africa/Juba", "Africa/Kampala", "Africa/Khartoum", "Africa/Kigali", "Africa/Kinshasa", "Africa/Lagos", "Africa/Libreville", "Africa/Lome", "Africa/Luanda", "Africa/Lubumbashi", "Africa/Lusaka", "Africa/Malabo", "Africa/Maputo", "Africa/Maseru", "Africa/Mbabane", "Africa/Mogadishu", "Africa/Monrovia", "Africa/Nairobi", "Africa/Ndjamena", "Africa/Niamey", "Africa/Nouakchott", "Africa/Ouagadougou", "Africa/Porto-Novo", "Africa/Sao_Tome", "Africa/Tripoli", "Africa/Tunis", "Africa/Windhoek", "America/Anchorage", "America/Anguilla", "America/Antigua", "America/Araguaina", "America/Argentina/Buenos_Aires", "America/Argentina/Catamarca", "America/Argentina/Cordoba", "America/Argentina/Jujuy", "America/Argentina/La_Rioja", "America/Argentina/Salta", "America/Argentina/San_Luis", "America/Argentina/Tucuman", "America/Aruba", "America/Asuncion", "America/Bahia", "America/Barbados", "America/Belem", "America/Belize", "America/Boa_Vista", "America/Bogota", "America/Boise", "America/Campo_Grande", "America/Cancun", "America/Caracas", "America/Cayenne", "America/Cayman", "America/Chicago", "America/Chihuahua", "America/Ciudad_Juarez", "America/Costa_Rica", "America/Cuiaba", "America/Curacao", "America/Denver", "America/Detroit", "America/Dominica", "America/Edmonton", "America/El_Salvador", "America/Fortaleza", "America/Grand_Turk", "America/Grenada", "America/Guadeloupe", "America/Guatemala", "America/Guayaquil", "America/Guyana", "America/Halifax", "America/Havana", "America/Hermosillo", "America/Indiana/Indianapolis", "America/Jamaica", "America/Kentucky/Louisville", "America/Kralendijk", "America/La_Paz", "America/Lima", "America/Los_Angeles", "America/Lower_Princes", "America/Maceio", "America/Managua", "America/Manaus", "America/Marigot", "America/Martinique", "America/Matamoros", "America/Mazatlan", "America/Merida", "America/Mexico_City", "America/Miquelon", "America/Monterrey", "America/Montevideo", "America/Montserrat", "America/Nassau", "America/New_York", "America/Nuuk", "America/Panama", "America/Paramaribo", "America/Phoenix", "America/Port-au-Prince", "America/Port_of_Spain", "America/Porto_Velho", "America/Puerto_Rico", "America/Recife", "America/Regina", "America/Rio_Branco", "America/Santarem", "America/Santiago", "America/Santo_Domingo", "America/Sao_Paulo", "America/St_Barthelemy", "America/St_Kitts", "America/St_Lucia", "America/St_Thomas", "America/St_Vincent", "America/Tegucigalpa", "America/Tijuana", "America/Toronto", "America/Tortola", "America/Vancouver", "America/Winnipeg", "Arctic/Longyearbyen", "Asia/Aden", "Asia/Almaty", "Asia/Amman", "Asia/Aqtobe", "Asia/Ashgabat", "Asia/Atyrau", "Asia/Baghdad", "Asia/Bahrain", "Asia/Baku", "Asia/Bangkok", "Asia/Barnaul", "Asia/Beirut", "Asia/Bishkek", "Asia/Brunei", "Asia/Chita", "Asia/Colombo", "Asia/Damascus", "Asia/Dhaka", "Asia/Dili", "Asia/Dubai", "Asia/Dushanbe", "Asia/Gaza", "Asia/Hebron", "Asia/Ho_Chi_Minh", "Asia/Hong_Kong", "Asia/Irkutsk", "Asia/Jakarta", "Asia/Jayapura", "Asia/Jerusalem", "Asia/Kabul", "Asia/Kamchatka", "Asia/Karachi", "Asia/Kathmandu", "Asia/Kolkata", "Asia/Krasnoyarsk", "Asia/Kuala_Lumpur", "Asia/Kuching", "Asia/Kuwait", "Asia/Macau", "Asia/Makassar", "Asia/Manila", "Asia/Muscat", "Asia/Nicosia", "Asia/Novokuznetsk", "Asia/Novosibirsk", "Asia/Omsk", "Asia/Oral", "Asia/Phnom_Penh", "Asia/Pontianak", "Asia/Pyongyang", "Asia/Qatar", "Asia/Qostanay", "Asia/Qyzylorda", "Asia/Riyadh", "Asia/Sakhalin", "Asia/Samarkand", "Asia/Seoul", "Asia/Shanghai", "Asia/Singapore", "Asia/Taipei", "Asia/Tashkent", "Asia/Tbilisi", "Asia/Tehran", "Asia/Thimphu", "Asia/Tokyo", "Asia/Tomsk", "Asia/Ulaanbaatar", "Asia/Vientiane", "Asia/Vladivostok", "Asia/Yakutsk", "Asia/Yangon", "Asia/Yekaterinburg", "Asia/Yerevan", "Atlantic/Bermuda", "Atlantic/Canary", "Atlantic/Cape_Verde", "Atlantic/Faroe", "Atlantic/Reykjavik", "Atlantic/South_Georgia", "Atlantic/St_Helena", "Atlantic/Stanley", "Australia/Adelaide", "Australia/Brisbane", "Australia/Hobart", "Australia/Melbourne", "Australia/Perth", "Australia/Sydney", "Europe/Amsterdam", "Europe/Andorra", "Europe/Astrakhan", "Europe/Athens", "Europe/Belgrade", "Europe/Berlin", "Europe/Bratislava", "Europe/Brussels", "Europe/Bucharest", "Europe/Budapest", "Europe/Chisinau", "Europe/Copenhagen", "Europe/Dublin", "Europe/Gibraltar", "Europe/Guernsey", "Europe/Helsinki", "Europe/Isle_of_Man", "Europe/Istanbul", "Europe/Jersey", "Europe/Kaliningrad", "Europe/Kirov", "Europe/Kyiv", "Europe/Lisbon", "Europe/Ljubljana", "Europe/London", "Europe/Luxembourg", "Europe/Madrid", "Europe/Malta", "Europe/Mariehamn", "Europe/Minsk", "Europe/Monaco", "Europe/Moscow", "Europe/Oslo", "Europe/Paris", "Europe/Podgorica", "Europe/Prague", "Europe/Riga", "Europe/Rome", "Europe/Samara", "Europe/San_Marino", "Europe/Sarajevo", "Europe/Saratov", "Europe/Simferopol", "Europe/Skopje", "Europe/Sofia", "Europe/Stockholm", "Europe/Tallinn", "Europe/Tirane", "Europe/Ulyanovsk", "Europe/Vaduz", "Europe/Vatican", "Europe/Vienna", "Europe/Vilnius", "Europe/Volgograd", "Europe/Warsaw", "Europe/Zagreb", "Europe/Zurich", "Indian/Antananarivo", "Indian/Christmas", "Indian/Cocos", "Indian/Comoro", "Indian/Kerguelen", "Indian/Mahe", "Indian/Maldives", "Indian/Mauritius", "Indian/Mayotte", "Indian/Reunion", "Pacific/Apia", "Pacific/Auckland", "Pacific/Efate", "Pacific/Fiji", "Pacific/Funafuti", "Pacific/Guadalcanal", "Pacific/Guam", "Pacific/Honolulu", "Pacific/Majuro", "Pacific/Nauru", "Pacific/Niue", "Pacific/Norfolk", "Pacific/Noumea", "Pacific/Pago_Pago", "Pacific/Palau", "Pacific/Pitcairn", "Pacific/Pohnpei", "Pacific/Port_Moresby", "Pacific/Rarotonga", "Pacific/Saipan", "Pacific/Tahiti", "Pacific/Tarawa", "Pacific/Tongatapu", "Pacific/Wallis"],
  rows: `Shanghai|CN|31.22|121.46|205
Chongqing|CN|29.56|106.56|205
Chengdu|CN|30.67|104.07|205
Beijing|CN|39.91|116.4|205
Guangzhou|CN|23.12|113.25|205
Shenzhen|CN|22.55|114.07|205
Kinshasa|CD|-4.33|15.31|28
Istanbul|TR|41.01|28.95|252
Lagos|NG|6.45|3.39|29
Ho Chi Minh City|VN|10.82|106.63|171
Tianjin|CN|39.14|117.18|205
Wuhan|CN|30.58|114.27|205
Lahore|PK|31.56|74.35|179
Xi’an|CN|34.26|108.93|205
Mumbai|IN|19.07|72.88|181
São Paulo|BR|-23.55|-46.64|135
Mexico City|MX|19.43|-99.13|114
Hangzhou|CN|30.29|120.16|205
Karachi|PK|24.86|67.01|179
Delhi|IN|28.65|77.23|181
Moscow|RU|55.75|37.62|266
Dhaka|BD|23.71|90.41|165
Seoul|KR|37.57|126.98|204
Harbin|CN|45.75|126.65|205
Tokyo|JP|35.69|139.69|212
Dongguan|CN|23.02|113.75|205
Cairo|EG|30.06|31.25|12
Hefei|CN|31.86|117.28|205
Johannesburg|ZA|-26.2|28.04|23
Weifang|CN|36.71|119.1|205
Nanjing|CN|32.06|118.78|205
Shenyang|CN|41.79|123.43|205
Foshan|CN|23.03|113.13|205
London|GB|51.51|-0.13|259
New York City|US|40.71|-74.01|120
Jakarta|ID|-6.21|106.85|174
Bengaluru|IN|12.97|77.59|181
Jinan|CN|36.67|117|205
Hanoi|VN|21.02|105.84|157
Taipei|TW|25.05|121.53|207
Lima|PE|-12.04|-77.03|103
Bogotá|CO|4.61|-74.08|70
Dalian|CN|38.91|121.6|205
Hong Kong|HK|22.28|114.17|172
Baghdad|IQ|33.34|44.4|154
Wuzhong|CN|37.99|106.2|205
Qingdao|CN|36.06|120.38|205
Tehran|IR|35.69|51.42|210
Yantai|CN|37.48|121.44|205
Hyderabad|IN|17.38|78.46|181
Rio de Janeiro|BR|-22.91|-43.18|135
Suzhou|CN|31.3|120.6|205
Zhengzhou|CN|34.76|113.65|205
Ahmedabad|IN|23.03|72.59|181
Abidjan|CI|5.35|-4|0
Nanning|CN|22.82|108.32|205
Kunming|CN|25.04|102.72|205
Shijiazhuang|CN|38.04|114.48|205
Changchun|CN|43.88|125.32|205
Pudong|CN|31.24|121.5|205
Sydney|AU|-33.87|151.21|234
Singapore|SG|1.29|103.85|206
Melbourne|AU|-37.81|144.96|232
Dar es Salaam|TZ|-6.82|39.27|16
Saint Petersburg|RU|59.94|30.31|266
Taiyuan|CN|37.87|112.56|205
Alexandria|EG|31.2|29.92|12
Bangkok|TH|13.75|100.5|157
Kano|NG|12|8.52|29
Santiago|CL|-33.46|-70.65|133
Cape Town|ZA|-33.93|18.42|23
Peshawar|PK|34.01|71.58|179
Zibo|CN|36.79|118.06|205
Jeddah|SA|21.49|39.19|201
Chennai|IN|13.09|80.28|181
Kolkata|IN|22.56|88.36|181
Xiamen|CN|24.48|118.08|205
Surat|IN|21.2|72.83|181
Yangzhou|CN|32.4|119.44|205
Huai'an|CN|33.59|119.02|205
Guiyang|CN|26.58|106.72|205
Yangon|MM|16.81|96.16|218
Bao'an|CN|22.55|113.88|205
Kabul|AF|34.53|69.17|177
Nairobi|KE|-1.28|36.82|41
Wuxi|CN|31.57|120.29|205
Giza|EG|30.01|31.21|12
Lanzhou|CN|36.06|103.84|205
Bamako|ML|12.61|-7.98|5
Riyadh|SA|24.69|46.72|201
Fuzhou|CN|26.06|119.31|205
Ürümqi|CN|43.8|87.6|205
New Taipei City|TW|25.06|121.46|207
Chattogram|BD|22.34|91.83|165
Addis Ababa|ET|9.02|38.75|2
Zaozhuang|CN|34.86|117.55|205
Zhongshan|CN|22.52|113.38|205
Shantou|CN|23.35|116.68|205
Los Angeles|US|34.05|-118.24|104
Faisalabad|PK|31.42|73.09|179
Dubai|AE|25.08|55.31|167
Yokohama|JP|35.43|139.65|212
Ningbo|CN|29.88|121.55|205
Casablanca|MA|33.59|-7.61|13
Ibadan|NG|7.38|3.91|29
Puyang|CN|29.46|119.89|205
Ankara|TR|39.92|32.85|252
Shiyan|CN|32.65|110.78|205
Hohhot|CN|40.81|111.65|205
Berlin|DE|52.52|13.41|240
Tangshan|CN|39.64|118.18|205
Rawalpindi|PK|33.6|73.05|179
Lüliang|CN|37.52|111.14|205
Durban|ZA|-29.86|31.03|23
Anshan|CN|41.12|122.99|205
Changzhou|CN|31.77|119.95|205
Busan|KR|35.1|129.03|204
Madrid|ES|40.42|-3.7|261
Pyongyang|KP|39.03|125.75|197
Pune|IN|18.52|73.86|181
Datong|CN|40.09|113.29|205
Bursa|TR|40.2|29.06|252
Changsha|CN|28.2|112.97|205
Quezon City|PH|14.65|121.05|188
Jaipur|IN|26.92|75.79|181
Huainan|CN|32.63|117|205
Surabaya|ID|-7.25|112.75|174
Incheon|KR|37.46|126.71|204
Haikou|CN|20.03|110.35|205
Caracas|VE|10.49|-66.88|74
Kyiv|UA|50.45|30.52|256
İzmir|TR|38.41|27.14|252
Huizhou|CN|23.11|114.42|205
Buenos Aires|AR|-34.61|-58.38|55
Yinchuan|CN|38.47|106.27|205
Taichung|TW|24.15|120.68|207
Kanpur|IN|26.47|80.35|181
Toronto|CA|43.65|-79.38|143
Quito|EC|-0.23|-78.52|93
Brisbane|AU|-27.47|153.03|230
Luanda|AO|-8.84|13.23|32
Baotou|CN|40.65|109.84|205
Osaka|JP|34.69|135.5|212
Linyi|CN|35.06|118.34|205
Baoding|CN|38.87|115.46|205
Kaohsiung|TW|22.62|120.31|207
Brooklyn|US|40.65|-73.95|120
Guayaquil|EC|-2.2|-79.89|93
Belo Horizonte|BR|-19.92|-43.94|135
Minhang|CN|31.11|121.37|205
Bazhong|CN|31.87|106.74|205
Salvador|BR|-12.98|-38.49|65
Abuja|NG|9.06|7.5|29
Gazipur|BD|24|90.42|165
Chicago|US|41.85|-87.65|77
Wenzhou|CN|28|120.67|205
Bekasi|ID|-6.23|106.99|174
Dakar|SN|14.69|-17.44|15
Haiphong|VN|20.86|106.68|157
Yunfu|CN|22.93|112.04|205
Mogadishu|SO|2.04|45.34|39
Kumasi|GH|6.69|-1.62|1
Bandung|ID|-6.92|107.61|174
Gujranwala|PK|32.16|74.19|179
Medan|ID|3.58|98.67|174
Lucknow|IN|26.84|80.92|181
Xining|CN|36.63|101.76|205
Ouagadougou|BF|12.37|-1.53|45
Nagpur|IN|21.15|79.08|181
Fortaleza|BR|-3.72|-38.54|88
Cali|CO|3.43|-76.52|70
Perth|AU|-31.95|115.86|233
Daegu|KR|35.87|128.6|204
Algiers|DZ|36.73|3.09|3
Nanchang|CN|28.68|115.85|205
Baku|AZ|40.38|49.89|156
Nagoya|JP|35.18|136.91|212
Rome|IT|41.89|12.51|272
Queens|US|40.68|-73.84|120
Houston|US|29.76|-95.36|77
Mashhad|IR|36.3|59.61|210
Shaoxing|CN|30|120.58|205
Nantong|CN|32.03|120.87|205
Baoshan|CN|31.41|121.49|205
Gaziantep|TR|37.06|37.38|252
Lubumbashi|CD|-11.66|27.48|33
Manaus|BR|-3.1|-60.02|108
Lusaka|ZM|-15.41|28.29|34
Brasília|BR|-15.78|-47.93|135
Zhuhai|CN|22.28|113.57|205
Santo Domingo|DO|18.47|-69.89|134
Lomé|TG|6.13|1.22|31
Multan|PK|30.2|71.48|179
Havana|CU|23.13|-82.38|96
Depok|ID|-6.4|106.82|174
Ordos|CN|39.61|109.78|205
Paris|FR|48.85|2.35|268
Coimbatore|IN|11.01|76.97|181
Qingyang|CN|35.71|107.64|205
Port Harcourt|NG|4.78|7.01|29
Pretoria|ZA|-25.74|28.19|23
Córdoba|AR|-31.41|-64.19|57
Mbuji-Mayi|CD|-6.14|23.59|33
Aleppo|SY|36.2|37.16|164
Kunshan|CN|31.38|120.95|205
Zunyi|CN|27.69|106.91|205
La Paz|BO|-16.5|-68.15|102
Lianyungang|CN|34.6|119.22|205
Medellín|CO|6.25|-75.57|70
Puning|CN|23.31|116.17|205
Indore|IN|22.72|75.83|181
Brazzaville|CG|-4.27|15.28|10
Tashkent|UZ|41.26|69.22|208
Ganzhou|CN|25.85|114.93|205
Almaty|KZ|43.25|76.91|149
Khartoum|SD|15.55|32.53|26
Hamburg|DE|53.55|9.99|240
Sapporo|JP|43.07|141.35|212
Songjiang|CN|31.03|121.22|205
Accra|GH|5.56|-0.2|1
Curitiba|BR|-25.43|-49.27|135
Sanaa|YE|15.35|44.21|148
Conakry|GN|9.54|-13.68|14
Tangerang|ID|-6.18|106.63|174
Tijuana|MX|32.5|-117|142
Hyderabad|PK|25.4|68.38|179
Beirut|LB|33.89|35.5|159
Jieyang|CN|23.54|116.37|205
Jilin|CN|43.85|126.56|205
Jiading|CN|31.39|121.24|205
Bucharest|RO|44.43|26.11|243
Camayenne|GN|9.54|-13.69|14
Kakamega|KE|0.28|34.75|41
Shangqiu|CN|34.41|115.66|205
Nanchong|CN|30.8|106.08|205
Tainan|TW|22.99|120.21|207
Kaduna|NG|10.53|7.44|29
Omdurman|SD|15.64|32.48|26
Davao|PH|7.07|125.61|188
Thāne|IN|19.2|72.96|181
Iztapalapa|MX|19.36|-99.06|114
Diyarbakır|TR|37.91|40.22|252
Santa Cruz de la Sierra|BO|-17.79|-63.18|102
Vadodara|IN|22.3|73.21|181
Adana|TR|36.99|35.33|252
Nanyang|CN|33.01|112.55|205
Abu Dhabi|AE|24.45|54.4|167
Palembang|ID|-2.92|104.75|174
Sharjah|AE|25.33|55.41|167
Bhopal|IN|23.25|77.4|181
Jiangmen|CN|22.58|113.08|205
Benin City|NG|6.34|5.63|29
Jiangyin|CN|31.91|120.26|205
Fuyang|CN|32.9|115.82|205
Montréal|CA|45.51|-73.59|143
Bayan Nur|CN|40.74|107.39|205
Chengtangcun|CN|35.08|117.19|205
Maracaibo|VE|10.64|-71.61|74
Chaozhou|CN|23.65|116.62|205
Minsk|BY|53.9|27.57|264
Budapest|HU|47.5|19.04|244
Qingyuan|CN|23.7|113.03|205
Tai’an|CN|36.19|117.12|205
Rasapūdipalem|IN|17.73|83.32|181
Pimpri-Chinchwad|IN|18.62|73.8|181
Caloocan|PH|14.65|120.97|188
Warsaw|PL|52.23|21.01|289
Soweto|ZA|-26.27|27.86|23
Semarang|ID|-6.99|110.42|174
Puebla|MX|19.05|-98.21|114
Vienna|AT|48.21|16.37|286
Barcelona|ES|41.39|2.16|261
Patna|IN|25.59|85.14|181
Mosul|IQ|36.34|43.12|154
Kallakurichi|IN|11.73|78.96|181
Kampala|UG|0.32|32.58|25
Changshu|CN|31.65|120.74|205
Rabat|MA|34.01|-6.83|13
Recife|BR|-8.05|-34.88|129
Phoenix|US|33.45|-112.07|124
Suzhou|CN|33.64|116.98|205
Ecatepec de Morelos|MX|19.6|-99.05|114
Lu’an|CN|31.74|116.52|205
Valencia|VE|10.16|-68|74
Ludhiana|IN|30.91|75.85|181
Yancheng|CN|33.36|120.16|205
Novosibirsk|RU|55.02|82.93|192
Erbil|IQ|36.19|44.01|154
Fukuoka|JP|33.6|130.42|212
Taizhou|CN|32.49|119.91|205
Daqing|CN|46.58|125|205
Kisangani|CD|0.52|25.19|33
Manila|PH|14.6|120.98|188
Wuhu|CN|31.35|118.43|205
Santiago de Querétaro|MX|20.59|-100.39|114
Dazhou|CN|31.21|107.46|205
León de los Aldama|MX|21.12|-101.68|114
Makkah|SA|21.43|39.83|201
Philadelphia|US|39.95|-75.16|120
Phnom Penh|KH|11.56|104.92|195
Guilin|CN|25.28|110.3|205
Damascus|SY|33.51|36.29|164
Quetta|PK|30.18|67|179
Zhaoqing|CN|23.05|112.46|205
Onitsha|NG|6.15|6.79|29
Mianyang|CN|31.47|104.68|205
Auckland|NZ|-36.85|174.76|303
Isfahan|IR|32.65|51.67|210
Wanzhou|CN|30.76|108.4|205
Astana|KZ|51.18|71.45|149
Harare|ZW|-17.83|31.05|22
Monrovia|LR|6.3|-10.8|40
Putian|CN|25.44|119.01|205
Kawasaki|JP|35.52|139.72|212
Goiânia|BR|-16.68|-49.25|135
San Antonio|US|29.42|-98.49|77
Kobe|JP|34.69|135.18|212
Jinzhou|CN|41.11|121.14|205
Stockholm|SE|59.33|18.07|280
Ciudad Juárez|MX|31.72|-106.46|79
Cần Thơ|VN|10.04|105.79|171
Munich|DE|48.14|11.58|240
Khulna|BD|22.81|89.56|165
Belém|BR|-1.46|-48.5|67
Yekaterinburg|RU|56.86|60.62|219
Porto Alegre|BR|-30.03|-51.23|135
Manhattan|US|40.78|-73.97|120
Nashik|IN|20|73.79|181
Taizhou|CN|28.66|121.43|205
Asunción|PY|-25.29|-57.65|64
Yiwu|CN|29.32|120.08|205
Zapopan|MX|20.72|-103.39|114
Makassar|ID|-5.15|119.43|187
Adelaide|AU|-34.93|138.6|229
Quanzhou|CN|24.91|118.59|205
Madurai|IN|9.92|78.12|181
Jinhua|CN|29.11|119.64|205
Kyoto|JP|35.02|135.75|212
Cixi|CN|30.18|121.25|205
Changde|CN|29.03|111.7|205
Kuala Lumpur|MY|3.14|101.69|183
Kayseri|TR|38.73|35.49|252
Kaifeng|CN|34.8|114.31|205
Karaj|IR|35.83|50.99|210
Kathmandu|NP|27.7|85.32|180
Daejeon|KR|36.35|127.38|204
Baoji|CN|34.37|107.24|205
Suqian|CN|33.95|118.3|205
Liuzhou|CN|24.32|109.41|205
Tirunelveli|IN|8.73|77.68|181
Konya|TR|37.87|32.48|252
Zhangjiagang|CN|31.86|120.54|205
Hanjishart|IN|34.39|74.34|181
Hanjishart|IN|34.39|74.34|181
Agra|IN|27.18|78.02|181
South Tangerang|ID|-6.29|106.72|174
Tabriz|IR|38.08|46.29|210
Kharkiv|UA|49.98|36.25|256
Xinyang|CN|32.12|114.07|205
Jinjiang|CN|24.82|118.57|205
Faridabad|IN|28.41|77.31|181
Bozhou|CN|33.88|115.77|205
Qujing|CN|25.48|103.78|205
San Diego|US|32.72|-117.16|104
Gwangju|KR|35.15|126.92|204
Zhanjiang|CN|21.23|110.39|205
Fushun|CN|41.89|123.94|205
Rājkot|IN|22.29|70.79|181
Luoyang|CN|34.67|112.44|205
Guadalajara|MX|20.68|-103.35|114
The Bronx|US|40.85|-73.87|120
Guankou|CN|28.16|113.63|205
Huế|VN|16.46|107.6|157
Milan|IT|45.46|9.19|272
Najafgarh|IN|28.61|76.98|181
Lianjiang|CN|21.65|110.28|205
N'Djamena|TD|12.11|15.04|42
Handan|CN|36.61|114.49|205
Bannu|PK|32.99|70.6|179
Yichang|CN|30.71|111.28|205
Antananarivo|MG|-18.91|47.54|292
Heze|CN|35.24|115.47|205
Guarulhos|BR|-23.46|-46.53|135
Abobo|CI|5.42|-4.02|0
Jamshedpur|IN|22.8|86.19|181
Douala|CM|4.05|9.7|18
Antalya|TR|36.91|30.7|252
Tbilisi|GE|41.69|44.83|209
Basrah|IQ|30.51|47.78|154
Dallas|US|32.78|-96.81|77
Saitama|JP|35.91|139.66|212
Niamey|NE|13.51|2.11|43
Liupanshui|CN|26.59|104.83|205
Taguig|PH|14.52|121.08|188
Maoming|CN|21.67|110.91|205
Calgary|CA|51.05|-114.09|86
Tripoli|LY|32.89|13.19|48
Madinah|SA|24.47|39.61|201
Yaoundé|CM|3.87|11.52|18
Batam|ID|1.15|104.02|174
Qinzhou|CN|21.98|108.65|205
Luohe|CN|33.57|114.03|205
Xiangyang|CN|32.04|112.14|205
Yangjiang|CN|21.86|111.96|205
Yixing|CN|31.36|119.82|205
Pimpri|IN|18.62|73.81|181
Da Nang|VN|16.07|108.22|171
Amman|JO|31.96|35.95|150
Budta|PH|7.2|124.44|188
Belgrade|RS|44.8|20.47|239
Biên Hòa|VN|10.94|106.82|171
Kananga|CD|-5.9|22.42|33
Qingpu|CN|31.15|121.11|205
Montevideo|UY|-34.9|-56.19|117
Xuchang|CN|34.03|113.86|205
Kalyān|IN|19.24|73.14|181
Zigong|CN|29.34|104.78|205
Nizhniy Novgorod|RU|56.33|44|266
Jepara|ID|-6.59|110.67|174
Maputo|MZ|-25.97|32.58|36
Xuzhou|CN|34.2|117.28|205
Dammam|SA|26.43|50.1|201
Neijiang|CN|29.58|105.06|205
Shiraz|IR|29.61|52.53|210
Heshan|CN|28.57|112.35|205
Dombivali|IN|19.22|73.08|181
Kazan|RU|55.79|49.12|266
Jining|CN|35.41|116.58|205
Barquisimeto|VE|10.06|-69.36|74
Shubrā al Khaymah|EG|30.13|31.25|12
Putuo|CN|31.25|121.39|205
Port-au-Prince|HT|18.54|-72.34|125
Suwon|KR|37.28|127.03|204
Liaocheng|CN|36.45|116|205
Jinzhong|CN|37.68|112.75|205
Callao|PE|-12.05|-77.13|103
Meerut|IN|28.98|77.71|181
Virār|IN|19.46|72.81|181
Nowrangapur|IN|19.23|82.55|181
Karbala|IQ|32.62|44.02|154
Changzhi|CN|36.18|113.11|205
Tianshui|CN|34.58|105.74|205
Sadr City|IQ|33.39|44.46|154
Yangpu|CN|31.26|121.52|205
Mombasa|KE|-4.05|39.66|41
Mandalay|MM|21.97|96.08|218
Srinagar|IN|34.09|74.81|181
Barranquilla|CO|10.97|-74.78|70
Chelyabinsk|RU|55.16|61.43|219
Mérida|MX|20.97|-89.62|113
Hiroshima|JP|34.4|132.45|212
Santiago de los Caballeros|DO|19.45|-70.69|134
Shymkent|KZ|42.31|69.6|149
Weinan|CN|34.5|109.51|205
Ghāziābād|IN|28.67|77.44|181
Matola|MZ|-25.96|32.46|36
Dhanbad|IN|23.8|86.43|181
Arequipa|PE|-16.4|-71.54|103
Fes|MA|34.03|-5|13
Gustavo Adolfo Madero|MX|19.49|-99.11|114
Nouakchott|MR|18.09|-15.98|44
Jiaxing|CN|30.75|120.75|205
Aurangabad|IN|19.88|75.34|181
Zhongwei|CN|37.51|105.19|205
Omsk|RU|54.99|73.37|193
Pikine|SN|14.76|-17.39|15
Pekanbaru|ID|0.52|101.44|174
Panjin|CN|41.12|122.07|205
Prague|CZ|50.09|14.42|270
Varanasi|IN|25.32|83.01|181
Jiujiang|CN|29.7|116|205
Samara|RU|53.21|50.14|273
Aba|NG|5.11|7.37|29
Amritsar|IN|31.62|74.88|181
Birmingham|GB|52.48|-1.9|259
Copenhagen|DK|55.68|12.57|246
Sofia|BG|42.7|23.32|279
Anyang|CN|36.1|114.38|205
Yerevan|AM|40.18|44.51|220
Vijayawada|IN|16.51|80.65|181
Fengxiang|CN|30.86|121.47|205
Bijie|CN|27.3|105.29|205
Monterrey|MX|25.68|-100.32|116
Kigali|RW|-1.95|30.06|27
Rostov-on-Don|RU|47.22|39.71|266
Zhuzhou|CN|27.83|113.15|205
Rui’an|CN|27.78|120.66|205
Malingao|PH|7.16|124.47|188
Touba|SN|14.86|-15.88|15
Ufa|RU|54.74|55.97|219
Ranchi|IN|23.34|85.31|181
Zoucheng|CN|35.4|116.97|205
Shangrao|CN|28.45|117.94|205
Lilongwe|MW|-13.97|33.79|9
Huaibei|CN|33.97|116.79|205
Maiduguri|NG|11.85|13.16|29
Xuhui|CN|31.2|121.45|205
Meishan|CN|30.04|103.84|205
Mwanza|TZ|-2.52|32.9|16
Ulsan|KR|35.54|129.31|204
Sendai|JP|38.27|140.87|212
Krasnoyarsk|RU|56.04|92.93|182
Fuzhou|CN|27.96|116.33|205
Bandar Lampung|ID|-5.43|105.26|174
Guigang|CN|23.12|109.59|205
Oslo|NO|59.91|10.75|267
Jabalpur|IN|23.17|79.95|181
Ilorin|NG|8.5|4.54|29
Aden|YE|12.78|45.04|148
Bogor|ID|-6.59|106.79|174
Ciudad Nezahualcoyotl|MX|19.4|-99.01|114
Hengyang|CN|26.89|112.62|205
Prayagraj|IN|25.44|81.84|181
Trujillo|PE|-8.12|-79.03|103
Visakhapatnam|IN|17.68|83.2|181
Goyang-si|KR|37.66|126.83|204
Yulin|CN|22.63|110.15|205
Jodhpur|IN|26.27|73.01|181
Gwalior|IN|26.23|78.17|181
Jingzhou|CN|30.35|112.19|205
Gqeberha|ZA|-33.96|25.61|23
Voronezh|RU|51.67|39.19|266
Xinxiang|CN|35.19|113.8|205
Yichun|CN|27.83|114.4|205
Sokoto|NG|13.06|5.24|29
Jos|NG|9.93|8.89|29
Tangier|MA|35.77|-5.8|13
Xianyang|CN|34.34|108.7|205
Mexicali|MX|32.63|-115.45|142
Pointe-Noire|CG|-4.78|11.86|10
Maceió|BR|-9.67|-35.74|106
Campinas|BR|-22.91|-47.06|135
Sanya|CN|18.25|109.51|205
Rangpur|BD|25.75|89.25|165
Kirkuk|IQ|35.47|44.39|154
Ashgabat|TM|37.95|58.38|152
Shaoguan|CN|24.8|113.58|205
Howrah|IN|22.58|88.32|181
Raipur|IN|21.23|81.63|181
Changwon|KR|35.23|128.68|204
Longyan|CN|25.07|117.02|205
Köln|DE|50.93|6.95|240
Dublin|IE|53.33|-6.25|247
Tiruchirappalli|IN|10.82|78.7|181
Yongzhou|CN|26.42|111.61|205
Brussels|BE|50.85|4.35|242
Zamboanga|PH|6.91|122.07|188
Ottawa|CA|45.41|-75.7|143
Huzhou|CN|30.87|120.09|205
Xinyi|CN|22.37|110.95|205
Volgograd|RU|48.71|44.5|288
Khartoum North|SD|15.65|32.53|26
Edmonton|CA|53.55|-113.47|86
Wuwei|CN|37.93|102.63|205
Jacksonville|US|30.33|-81.66|120
Fort Worth|US|32.73|-97.32|77
Yishui|CN|35.78|118.63|205
Hanzhong|CN|33.08|107.02|205
Hezhou|CN|24.4|111.57|205
Kota|IN|25.18|75.84|181
Zhu Cheng City|CN|36|119.4|205
Dongying|CN|37.46|118.49|205
Luzhou|CN|28.89|105.43|205
San Jose|US|37.34|-121.89|104
Sholapur|IN|17.67|75.91|181
Marrakesh|MA|31.63|-8|13
Guatemala City|GT|14.64|-90.51|92
Meizhou|CN|24.29|116.12|205
Yueyang|CN|29.37|113.09|205
Laiwu|CN|36.19|117.66|205
Lviv|UA|49.84|24.02|256
Esenyurt|TR|41.03|28.68|252
Perm|RU|58.01|56.25|219
Zaria|NG|11.11|7.72|29
Chiba|JP|35.6|140.12|212
Pingdingshan|CN|33.73|113.32|205
Ciudad Guayana|VE|8.35|-62.64|74
Sargodha|PK|32.09|72.67|179
Dnipro|UA|48.47|35.04|256
Austin|US|30.27|-97.74|77
Managua|NI|12.13|-86.25|107
Bengbu|CN|32.94|117.36|205
Salé|MA|34.05|-6.8|13
Jerusalem|IL|31.77|35.22|176
Chandigarh|IN|30.74|76.79|181
Feicheng|CN|36.25|116.77|205
Cebu City|PH|10.32|123.89|188
Sanhe|CN|39.98|117.07|205
Guli|CN|28.88|120.03|205
Tiruppur|IN|11.12|77.35|181
Guwahati|IN|26.18|91.75|181
Xiangtan|CN|27.85|112.9|205
Linfen|CN|36.09|111.52|205
Victoria|HK|22.29|114.14|172
Zhenjiang|CN|32.21|119.46|205
Enugu|NG|6.44|7.5|29
Rosario|AR|-32.95|-60.64|57
Sulţānah|SA|24.49|39.59|201
Huludao|CN|40.75|120.84|205
Hubballi|IN|15.35|75.13|181
Padang|ID|-0.95|100.35|174
Kitakyushu|JP|33.85|130.85|212
Taiz|YE|13.58|44.02|148
Kingston|JM|18|-76.79|99
Baoshan|CN|25.12|99.16|205
Chihuahua|MX|28.64|-106.09|78
Nay Pyi Taw|MM|19.75|96.13|218
Eskişehir|TR|39.78|30.52|252
Mysuru|IN|12.3|76.64|181
Chengde|CN|40.95|117.96|205
Salem|IN|11.65|78.16|181
São Luís|BR|-2.53|-44.3|88
Seongnam-si|KR|37.44|127.14|204
Cartagena|CO|10.4|-75.49|70
Antipolo|PH|14.63|121.12|188
Columbus|US|39.96|-83|120
Sialkot|PK|32.49|74.53|179
Charlotte|US|35.23|-80.84|120
Laibin|CN|23.75|109.22|205
Warri|NG|5.52|5.75|29
Naples|IT|40.85|14.27|272
Xiaogan|CN|30.93|113.92|205
Wuchuan|CN|21.46|110.77|205
Odesa|UA|46.49|30.74|256
Campo Grande|BR|-20.44|-54.65|72
Ziyang|CN|30.12|104.65|205
Bobo-Dioulasso|BF|11.18|-4.29|45
Bahawalpur|PK|29.4|71.68|179
Quzhou|CN|28.96|118.87|205
Blantyre|MW|-15.78|35.01|9
Donetsk|UA|48.02|37.8|256
Abū Ghurayb|IQ|33.31|44.18|154
Qom|IR|34.64|50.88|210
Bishkek|KG|42.87|74.59|160
Krasnodar|RU|45.05|38.98|266
Natal|BR|-5.79|-35.21|88
Pingxiang|CN|27.62|113.85|205
Malang|ID|-7.98|112.63|174
Cancún|MX|21.17|-86.85|73
Indianapolis|US|39.77|-86.16|98
Gurugram|IN|28.46|77.03|181
Bhubaneswar|IN|20.27|85.83|181
El Alto|BO|-16.5|-68.16|102
Zhoushan|CN|29.99|122.2|205
Qiqihar|CN|47.34|123.96|205
Mulenvos|AO|-8.87|13.33|32
Sulaymaniyah|IQ|35.56|45.43|154
Marseille|FR|43.3|5.38|268
Bhiwandi|IN|19.3|73.06|181
Soshanguve|ZA|-25.47|28.1|23
Laiyang|CN|36.98|120.71|205
Daye|CN|30.08|114.95|205
Teresina|BR|-5.09|-42.8|88
Ankang|CN|32.68|109.02|205
Jalandhar|IN|31.33|75.58|181
Rotterdam|NL|51.92|4.48|235
Langfang|CN|39.52|116.71|205
Lhasa|CN|29.65|91.1|205
Duque de Caxias|BR|-22.79|-43.31|135
Viana|AO|-8.91|13.37|32
Jiaozuo|CN|35.24|113.24|205
Samarinda|ID|-0.49|117.15|187
Benxi|CN|41.29|123.77|205
Wanxian|CN|30.82|108.37|205
Guang’an|CN|30.47|106.64|205
Johor Bahru|MY|1.47|103.76|183
Arifwala|PK|30.29|73.07|179
Pasig City|PH|14.59|121.06|188
Cheongju-si|KR|36.64|127.49|204
Kanayannur|IN|9.97|76.27|181
Tegucigalpa|HN|14.08|-87.21|141
Bucheon-si|KR|37.5|126.78|204
Thanh Hóa|VN|19.8|105.77|157
Turin|IT|45.07|7.69|272
Al Ain City|AE|24.19|55.76|167
Libreville|GA|0.39|9.45|30
Saratov|RU|51.54|45.99|276
Ulan Bator|MN|47.91|106.88|214
Weihai|CN|37.51|122.11|205
Takeo|KH|10.99|104.78|195
Nova Iguaçu|BR|-22.76|-43.45|135
Cochabamba|BO|-17.38|-66.16|102
Ahvaz|IR|31.32|48.68|210
Vientiane|LA|17.97|102.6|215
São Bernardo do Campo|BR|-23.69|-46.56|135
Shangyu|CN|30.02|120.87|205
Xinyu|CN|27.8|114.93|205
Pietermaritzburg|ZA|-29.62|30.39|23
Yibin|CN|28.76|104.64|205
Naucalpan de Juárez|MX|19.48|-99.24|114
Kampung Baru Subang|MY|3.15|101.53|183
Bouaké|CI|7.69|-5.03|0
Taicang|CN|31.45|121.09|205
San Francisco|US|37.77|-122.42|104
Sakai|JP|34.58|135.47|212
Valencia|ES|39.47|-0.38|261
Jinshan|CN|30.84|121.29|205
Chenzhou|CN|25.8|113.03|205
João Pessoa|BR|-7.12|-34.86|88
Bukavu|CD|-2.49|28.84|33
Kraków|PL|50.06|19.94|289
Dandong|CN|40.13|124.39|205
Barcelona|VE|10.14|-64.69|74
Bangui|CF|4.36|18.55|6
Hermosillo|MX|29.09|-110.97|97
Bhayandar|IN|19.3|72.85|181
Culiacán|MX|24.8|-107.39|112
Petaling Jaya|MY|3.11|101.61|183
Anqing|CN|30.51|117.05|205
Oran|DZ|35.7|-0.64|3
Freetown|SL|8.49|-13.24|20
San Pedro Sula|HN|15.51|-88.03|141
Narela|IN|28.85|77.09|181
Xingtai|CN|37.06|114.49|205
Niigata|JP|37.92|139.04|212
Muscat|OM|23.58|58.41|189
Zarqa|JO|32.07|36.09|150
Çankaya|TR|39.92|32.86|252
Küçükçekmece|TR|40.99|28.77|252
Hamamatsu|JP|34.7|137.73|212
Kolwezi|CD|-10.71|25.47|33
Vinh|VN|18.67|105.69|157
Thiruvananthapuram|IN|8.49|76.95|181
Zhaotong|CN|27.32|103.72|205
Panzhihua|CN|26.59|101.71|205
Chuzhou|CN|32.32|118.3|205
Seattle|US|47.61|-122.33|104
Port Said|EG|31.27|32.3|12
Cúcuta|CO|7.91|-72.5|70
Homs|SY|34.72|36.73|164
Xuancheng|CN|30.95|118.76|205
Ibb|YE|13.97|44.18|148
Tasikmalaya|ID|-7.33|108.22|174
Nampula|MZ|-15.12|39.27|36
Bujumbura|BI|-3.38|29.36|11
Tyumen|RU|57.15|65.53|219
Erzurum|TR|39.91|41.28|252
Anshun|CN|26.25|105.93|205
Dodoma|TZ|-6.17|35.74|16
Rajshahi|BD|24.37|88.6|165
Dera Ismail Khan|PK|31.83|70.9|179
Sorocaba|BR|-23.5|-47.46|135
Wuzhou|CN|23.48|111.29|205
Ipoh|MY|4.58|101.08|183
Qinhuangdao|CN|39.94|119.59|205
Benghazi|LY|32.11|20.07|48
Uberlândia|BR|-18.92|-48.28|135
Alīgarh|IN|27.88|78.07|181
Shaoyang|CN|27.24|111.46|205
Malatya|TR|38.35|38.32|252
Winnipeg|CA|49.88|-97.15|146
Ōta|JP|35.56|139.72|212
Andijon|UZ|40.78|72.35|208
Bareilly|IN|28.37|79.43|181
Buraydah|SA|26.33|43.97|201
Hegang|CN|47.35|130.29|205
Morelia|MX|19.7|-101.18|114
Riga|LV|56.95|24.11|271
Zhuanghe|CN|39.7|122.99|205
Amsterdam|NL|52.37|4.89|235
Cagayan de Oro|PH|8.48|124.65|188
Ma’anshan|CN|31.69|118.51|205
Shah Alam|MY|3.09|101.53|183
Bağcılar|TR|41.04|28.86|252
Shizuishan|CN|38.98|106.39|205
Kumamoto|JP|32.81|130.69|212
Oyo|NG|7.85|3.93|29
Serang|ID|-6.12|106.15|174
Torreón|MX|25.54|-103.42|116
Deyang|CN|31.13|104.38|205
Abeokuta|NG|7.16|3.35|29
Al Ḩudaydah|YE|14.8|42.95|148
Yangquan|CN|37.86|113.56|205
Akure|NG|7.25|5.19|29
Denver|US|39.74|-104.98|83
Osasco|BR|-23.53|-46.79|135
Kikolo|AO|-8.78|13.33|32
Maianga|AO|-8.85|13.24|32
São José dos Campos|BR|-23.18|-45.89|135
Aihara|JP|35.6|139.32|212
Evaton|ZA|-26.53|27.85|23
Valenzuela|PH|14.7|120.97|188
Muzaffarābād|PK|34.37|73.47|179
Okayama|JP|34.65|133.93|212
San Luis Potosí|MX|22.15|-100.97|116
Aguascalientes|MX|21.88|-102.28|114
General Santos|PH|6.11|125.17|188
Zhumadian|CN|32.98|114.03|205
Morādābād|IN|28.84|78.78|181
Sagamihara|JP|35.57|139.24|212
Mississauga|CA|43.58|-79.66|143
Namangan|UZ|41|71.67|208
Zaporizhzhya|UA|47.85|35.12|256
Zanzibar|TZ|-6.16|39.2|16
Saltillo|MX|25.43|-100.98|116
Latakia|SY|35.53|35.79|164
Warangal|IN|18|79.58|181
Paranaque City|PH|14.48|121.02|188
Tolyatti|RU|53.53|49.35|273
Santo Domingo Oeste|DO|18.5|-70|134
Santo Domingo Este|DO|18.49|-69.85|134
Battagram|PK|34.68|73.02|179
Suez|EG|29.97|32.53|12
Changzhi|CN|35.21|111.74|205
Ribeirão Preto|BR|-21.18|-47.81|135
Agadir|MA|30.42|-9.6|13
Sarajevo|BA|43.85|18.36|275
Balikpapan|ID|-1.27|116.83|187
Changning|CN|31.22|121.42|205
Bauchi|NG|10.31|9.84|29
Shizuoka|JP|34.98|138.38|212
Tunis|TN|36.82|10.17|49
Zhangjiakou|CN|40.78|114.87|205
Washington|US|38.9|-77.04|120
Nashville|US|36.17|-86.78|77
Fuxin|CN|42.02|121.66|205
Ta’if|SA|21.27|40.42|201
Changsha|CN|22.38|112.68|205
Huangshi|CN|30.25|115.05|205
Liaoyang|CN|41.27|123.17|205
Hlaingthaya|MM|16.85|96.07|218
Beira|MZ|-19.84|34.84|36
Hongkou|CN|31.25|121.49|205
Zaragoza|ES|41.66|-0.88|261
Sevilla|ES|37.38|-5.97|261
Baise|CN|23.89|106.63|205
Pontianak|ID|-0.03|109.33|196
Situbondo|ID|-7.71|114.01|174
Agege|NG|6.62|3.33|29
Binzhou|CN|37.37|118.02|205
Oklahoma City|US|35.47|-97.52|77
Yuncheng|CN|35.02|110.99|205
Dezhou|CN|37.45|116.37|205
Dushanbe|TJ|38.54|68.78|168
Cotonou|BJ|6.37|2.42|46
El Paso|US|31.76|-106.49|83
Gorakhpur|IN|26.77|83.37|181
Guadalupe|MX|25.68|-100.26|116
Wrocław|PL|51.1|17.03|289
Denpasar|ID|-8.65|115.22|187
Guntur|IN|16.3|80.46|181
Katsina|NG|12.99|7.6|29
Sanmenxia|CN|34.78|111.19|205
E’zhou|CN|30.4|114.89|205
Camama|AO|-8.94|13.27|32
Tabuk|SA|28.4|36.57|201
Kitwe|ZM|-12.8|28.21|34
Bulawayo|ZW|-20.15|28.58|22
Mudanjiang|CN|44.55|129.63|205
Aracaju|BR|-10.91|-37.07|106
Joinville|BR|-26.3|-48.85|135
Athens|GR|37.98|23.73|238
Zagreb|HR|45.81|15.98|290
Leshan|CN|29.56|103.76|205
Santo André|BR|-23.66|-46.54|135
Vancouver|CA|49.25|-123.12|145
Rizhao|CN|35.41|119.53|205
Helsinki|FI|60.17|24.94|250
Cheonan|KR|36.81|127.15|204
Acapulco de Juárez|MX|16.85|-99.91|114
Dongcun|CN|36.78|121.16|205
Banjarmasin|ID|-3.32|114.59|187
Puducherry|IN|11.93|79.83|181
Suining|CN|30.51|105.57|205
Brampton|CA|43.68|-79.77|143
Huangpu|CN|31.24|121.48|205
Golfe|AO|-8.87|13.26|32
Puyang|CN|35.76|115.04|205
Soacha|CO|4.58|-74.22|70
Boston|US|42.36|-71.06|120
Tlalnepantla|MX|19.54|-99.2|114
Portland|US|45.52|-122.68|104
Calumbo|AO|-9.15|13.42|32
Tlaquepaque|MX|20.64|-103.29|114
Frankfurt am Main|DE|50.12|8.68|240
Macau|MO|22.2|113.55|186
Palermo|IT|38.12|13.36|272
Izhevsk|RU|56.85|53.2|273
Colombo|LK|6.94|79.85|163
Maturín|VE|9.75|-63.18|74
Amravati|IN|20.93|77.75|181
Lingyuan|CN|41.24|119.4|205
Detroit|US|42.33|-83.05|84
Mingguang|CN|32.78|117.96|205
Osogbo|NG|7.77|4.56|29
Bikaner|IN|28.02|73.31|181
Jaboatão dos Guararapes|BR|-8.11|-35.01|129
Hoji ya Henda|AO|-8.81|13.29|32
Las Vegas|US|36.17|-115.14|104
Hwaseong-si|KR|37.21|126.82|204
Gold Coast|AU|-28|153.43|230
Łódź|PL|51.77|19.47|289
Jeonju|KR|35.82|127.15|204
Chongming|CN|31.62|121.7|205
Al Aḩmadī|KW|29.08|48.08|185
Cuenca|EC|-2.9|-79|93
Chisinau|MD|47.01|28.86|245
Likasi|CD|-10.98|26.74|33
Jambi City|ID|-1.6|103.62|174
Hebi|CN|35.73|114.29|205
Comilla|BD|23.46|91.19|165
Tshikapa|CD|-6.42|20.8|33
Chunian|PK|30.97|73.98|179
Kochi|IN|9.94|76.26|181
Memphis|US|35.15|-90.05|77
Jingmen|CN|31.03|112.2|205
Barnaul|RU|53.36|83.73|158
Piura|PE|-5.18|-80.66|103
Siping|CN|43.16|124.38|205
Bhilai|IN|21.21|81.43|181
Ndola|ZM|-12.96|28.64|34
Contagem|BR|-19.93|-44.05|135
Ulyanovsk|RU|54.33|48.39|283
Djibouti|DJ|11.59|43.15|17
Glasgow|GB|55.87|-4.26|259
Panshan|CN|41.19|122.05|205
Louisville|US|38.25|-85.76|100
Irkutsk|RU|52.3|104.29|173
Ansan-si|KR|37.32|126.82|204
Al Mansurah|EG|31.04|31.38|12
Kermanshah|IR|34.31|47.06|210
Jiaozhou|CN|36.28|120|205
Düsseldorf|DE|51.22|6.78|240
Suizhou|CN|31.71|113.36|205
Villa Nueva|GT|14.53|-90.59|92
Khabarovsk|RU|48.46|135.1|216
Cuiabá|BR|-15.6|-56.1|81
Arusha|TZ|-3.37|36.68|16
Feira de Santana|BR|-12.27|-38.97|65
Las Piñas|PH|14.45|120.98|188
Chizhou|CN|30.66|117.48|205
Coyoacán|MX|19.35|-99.16|114
Stuttgart|DE|48.78|9.18|240
Ya'an|CN|29.99|103|205
Cuttack|IN|20.46|85.88|181
Borivli|IN|19.23|72.86|181
Chiclayo|PE|-6.77|-79.85|103
Yaroslavl|RU|57.63|39.87|266
Gothenburg|SE|57.71|11.97|280
Kawaguchi|JP|35.81|139.71|212
Bukit Rahman Putra|MY|3.22|101.56|183
Jhang Sadr|PK|31.27|72.32|179
Ha'il|SA|27.52|41.69|201
Bhavnagar|IN|21.76|72.15|181
Benoni|ZA|-26.19|28.32|23
Vladivostok|RU|43.11|131.87|216
Tuxtla|MX|16.75|-93.12|113
Kryvyy Rih|UA|47.91|33.39|256
Sanming|CN|26.25|117.62|205
Islamabad|PK|33.72|73.04|179
Sāngli|IN|16.85|74.56|181
Jamnagar|IN|22.47|70.07|181
Lubango|AO|-14.92|13.49|32
Pokhara|NP|28.27|83.97|180
Shuangyashan|CN|46.68|131.13|205
Borama|SO|9.94|43.18|39
Luancheng|CN|37.88|114.65|205
Makhachkala|RU|42.98|47.5|266
Anyang-si|KR|37.39|126.93|204
Huambo|AO|-12.78|15.74|32
Samarkand|UZ|39.65|66.96|203
Mengzi|CN|23.37|103.38|205
Kagoshima|JP|31.57|130.55|212
Mukalla|YE|14.54|49.12|148
Rasht|IR|37.28|49.59|210
Mar del Plata|AR|-38|-57.56|55
Essen|DE|51.46|7.01|240
Al Maḩallah al Kubrá|EG|30.97|31.17|12
Málaga|ES|36.72|-4.42|261
Shekhupura|PK|31.71|73.99|179
Yingkou|CN|40.66|122.23|205
Zhangzhou|CN|24.51|117.66|205
Reynosa|MX|26.08|-98.28|111
Thuận An|VN|10.92|106.71|171
Dortmund|DE|51.51|7.47|240
Baltimore|US|39.29|-76.61|120
Pelentong|MY|1.52|103.82|183
Cimahi|ID|-6.87|107.54|174
Londrina|BR|-23.31|-51.16|135
Bucaramanga|CO|7.12|-73.12|70
Genoa|IT|44.4|8.94|272
Hachiōji|JP|35.66|139.32|212
Malacca|MY|2.2|102.24|183
Nha Trang|VN|12.25|109.19|171
Kerman|IR|30.28|57.08|210
Orūmīyeh|IR|37.55|45.08|210
Bahçelievler|TR|41|28.86|252
Tanta|EG|30.79|31|12
Jammu|IN|32.74|74.86|181
Iskandar Puteri|MY|1.39|103.62|183
Calamba|PH|14.21|121.17|188
Tlalpan|MX|19.3|-99.16|114
Herāt|AF|34.35|62.2|177
Dongsheng|CN|39.82|109.98|205
Gujrat|PK|32.57|74.08|179
Tomsk|RU|56.5|84.98|213
Ümraniye|TR|41.02|29.12|252
Shihezi|CN|44.3|86.04|205
Nakuru|KE|-0.31|36.07|41
Hamilton|CA|43.25|-79.85|143
Irbid|JO|32.56|35.85|150
Manchester|GB|53.48|-2.24|259
Kota Bharu|MY|6.12|102.24|183
Surrey|CA|49.11|-122.83|145
Meknes|MA|33.89|-5.55|13
Puente Alto|CL|-33.61|-70.58|133
Nyala|SD|12.05|24.88|26
Xinmin|CN|41.99|122.83|205
Dresden|DE|51.05|13.74|240
Orenburg|RU|51.77|55.1|219
Albuquerque|US|35.08|-106.65|83
Bokāro|IN|23.67|86.15|181
Asmara|ER|15.34|38.93|4
Sukkur|PK|27.7|68.86|179
Milwaukee|US|43.04|-87.91|77
Wenchang|CN|19.55|110.8|205
Ile-Ife|NG|7.48|4.56|29
Gombe|NG|10.29|11.17|29
Hamhŭng|KP|39.92|127.54|197
Kemerovo|RU|55.35|86.1|191
Nasiriyah|IQ|31.06|46.26|154
Bloemfontein|ZA|-29.12|26.21|23
Sheffield|GB|53.38|-1.47|259
Santiago de Cuba|CU|20.02|-75.82|96
Cuautitlán Izcalli|MX|19.64|-99.22|114
Benguela|AO|-12.58|13.4|32
Chuxiong|CN|25.04|101.55|205
Balbala|DJ|11.56|43.11|17
Huaihua|CN|27.56|110|205
Sishui|CN|35.65|117.28|205
Muntinlupa|PH|14.39|121.05|188
Zahedan|IR|29.5|60.86|210
Banqiao|TW|25.01|121.47|207
Nanded|IN|19.16|77.31|181
Kozhikode|IN|11.25|75.78|181
Ulanqab|CN|40.99|113.13|205
Cabinda|AO|-5.56|12.19|32
Ajegunle|NG|6.45|3.33|29
Pristina|XK|42.67|21.17|239
Ogbia|NG|4.69|6.32|29
Jiamusi|CN|46.8|130.31|205
Korla|CN|41.76|86.15|205
Kolhāpur|IN|16.7|74.23|181
Porto Velho|BR|-8.76|-63.9|127
San Miguel de Tucumán|AR|-26.82|-65.21|62
Kuantan|MY|3.81|103.33|183
Sevastopol|UA|44.61|33.52|277
Nellore|IN|14.45|79.99|181
Bremen|DE|53.08|8.81|240
Wanning|CN|18.8|110.38|205
Owerri|NG|5.48|7.03|29
Kota Kuala Muda|MY|5.59|100.37|183
Sungai Petani|MY|5.65|100.49|183
Xinzhou|CN|38.41|112.73|205
Kotō|JP|32.78|130.75|212
Kalaburagi|IN|17.34|76.84|181
Tucson|US|32.22|-110.93|124
Selayang Baru Utara|MY|3.25|101.67|183
Vilnius|LT|54.69|25.28|287
Ajmer|IN|26.45|74.64|181
Pingdu|CN|36.78|119.95|205
Fresno|US|36.75|-119.77|104
Mbeya|TZ|-8.9|33.45|16
Juiz de Fora|BR|-21.76|-43.35|135
Jebel Ali|AE|25|55.11|167
Calabar|NG|4.96|8.33|29
Oujda|MA|34.68|-1.91|13
Novokuznetsk|RU|53.76|87.14|191
Ryazan’|RU|54.63|39.7|266
Ji’an|CN|27.12|114.98|205
Sahiwal|PK|30.67|73.1|179
Mersin|TR|36.81|34.64|252
Nilüfer|TR|40.21|28.92|252
Leeds|GB|53.8|-1.55|259
Poznań|PL|52.41|16.93|289
Aqsu|CN|41.18|80.28|205
Ebute Ikorodu|NG|6.6|3.49|29
Ananindeua|BR|-1.37|-48.37|67
Tanggu|CN|39.02|117.65|205
Pasir Gudang|MY|1.46|103.91|183
Astrakhan|RU|46.35|48.04|237
Okara|PK|30.81|73.45|179
Nansana|UG|0.36|32.53|25
Kimhae|KR|35.23|128.88|204
Ar Raqqah|SY|35.95|39.01|164
Québec|CA|46.81|-71.21|143
Cuauhtémoc|MX|19.45|-99.15|114
Shangluo|CN|33.87|109.93|205
Himeji|JP|34.82|134.7|212
Ibagué|CO|4.44|-75.2|70
Antwerp|BE|51.22|4.4|242
Assiut|EG|27.18|31.18|12
Hamadān|IR|34.8|48.51|210
Qionghai|CN|19.24|110.46|205
Aparecida de Goiânia|BR|-16.82|-49.24|135
Cangzhou|CN|38.31|116.85|205
Mohammadpur|BD|24.9|88.53|165
Surakarta|ID|-7.56|110.83|174
Yuanping|CN|38.72|112.76|205
San Salvador|SV|13.69|-89.19|87
Beihai|CN|21.48|109.12|205
Van|TR|38.49|43.38|252
Sacramento|US|38.58|-121.49|104
Thủ Đức|VN|10.85|106.77|171
Üsküdar|TR|41.02|29.01|252
Penza|RU|53.2|45.01|266
Mazār-e Sharīf|AF|36.71|67.11|177
Kandahār|AF|31.61|65.71|177
Hengshui|CN|37.74|115.68|205
Dehradun|IN|30.32|78.03|181
Erode|IN|11.34|77.73|181
Lyon|FR|45.75|4.85|268
Salta|AR|-24.81|-65.42|60
Serra|BR|-20.13|-40.31|135
Esenler|TR|41.04|28.88|252
Daxing’anling|CN|52.33|124.71|205
Qui Nhon|VN|13.78|109.22|171
Al Fayyum|EG|29.31|30.84|12
Durgapur|IN|23.52|87.31|181
Utsunomiya|JP|36.57|139.88|212
Victoria de Durango|MX|24.02|-104.66|116
Belford Roxo|BR|-22.76|-43.4|135
Lisbon|PT|38.73|-9.15|257
Rahim Yar Khan|PK|28.42|70.3|179
Ulhasnagar|IN|19.22|73.15|181
Guangyuan|CN|32.44|105.82|205
Loni|IN|28.75|77.29|181
Siliguri|IN|26.71|88.43|181
Nuremberg|DE|49.45|11.08|240
Niterói|BR|-22.88|-43.1|135
Ujjain|IN|23.18|75.78|181
Hannover|DE|52.37|9.73|240
Edinburgh|GB|55.95|-3.2|259
Macapá|BR|0.04|-51.07|67
Xianning|CN|29.84|114.32|205
Toulouse|FR|43.6|1.44|268
Thembisa|ZA|-26|28.23|23
Carrefour|HT|18.53|-72.4|125
Matsuyama|JP|33.84|132.77|212
Bilimora|IN|20.77|72.96|181
Kasur|PK|31.12|74.45|179
Atlanta|US|33.75|-84.39|120
Heroica Matamoros|MX|25.88|-97.5|111
Makati City|PH|14.55|121.03|188
Tonghua|CN|41.72|125.93|205
Mianzhu, Deyang, Sichuan|CN|31.34|104.22|205
Naberezhnyye Chelny|RU|55.74|52.42|266
Lipetsk|RU|52.59|39.55|266
Kikwit|CD|-5.04|18.82|28
Florianópolis|BR|-27.6|-48.55|135
Banan|CN|29.38|106.54|205
Newcastle|AU|-32.93|151.78|234
Tuen Mun|HK|22.39|113.97|172
Zhangye|CN|38.93|100.45|205
Kirov|RU|58.6|49.66|255
Kashgar|CN|39.47|75.99|205
Mukim Pulai|MY|1.53|103.67|183
Najrān|SA|17.49|44.13|201
Zhoukou|CN|33.61|114.65|205
Leipzig|DE|51.34|12.37|240
Pingliang|CN|35.54|106.69|205
Duisburg|DE|51.43|6.77|240
Āsansol|IN|23.68|86.98|181
Arāk|IR|34.09|49.7|210
Maipú|CL|-33.51|-70.77|133
Homyel'|BY|52.43|30.98|264
Aktobe|KZ|50.28|57.21|151
Kota Kinabalu|MY|5.97|116.07|184
Talatona|AO|-8.92|13.19|32
Kampung Larkin Lama|MY|1.5|103.74|183
Kota Damansara|MY|3.15|101.58|183
Jalalpur Pirwala|PK|29.51|71.22|179
Mangaluru|IN|12.92|74.86|181
Zhucheng|CN|35.99|119.4|205
Santa Marta|CO|11.24|-74.19|70
Matsudo|JP|35.78|139.9|212
Hāthazāri|BD|22.51|91.81|165
Lapu-Lapu City|PH|10.31|123.95|188
Karagandy|KZ|49.8|73.1|149
Loudi|CN|27.73|111.99|205
Liverpool|GB|53.41|-2.98|259
Sha Tin|HK|22.38|114.18|172
Dera Ghazi Khan|PK|30.05|70.64|179
Hecun|CN|36.53|114.11|205
Higashiosaka|JP|34.67|135.58|212
Pindi Bhattian|PK|31.9|73.27|179
Cheboksary|RU|56.13|47.25|266
Pohang|KR|36.03|129.36|204
Shanwei|CN|22.78|115.35|205
Montería|CO|8.75|-75.88|70
Ruiru|KE|-1.15|36.96|41
Valledupar|CO|10.47|-73.25|70
Belagavi|IN|15.85|74.5|181
Ajman|AE|25.4|55.48|167
Jianshui|CN|24.28|101.22|205
Sancaktepe|TR|41|29.23|252
Port Sudan|SD|19.62|37.22|26
Toluca|MX|19.29|-99.65|114
Ciudad López Mateos|MX|19.54|-99.23|114
Al Khuşūş|EG|30.15|31.32|12
Jeju City|KR|33.51|126.52|204
Gdańsk|PL|54.35|18.65|289
Miami|US|25.77|-80.19|120
Omaha|US|41.26|-95.94|77
Nishinomiya|JP|34.72|135.33|212
Masina|CD|-4.38|15.39|28
Sahāranpur|IN|29.97|77.55|181
Vellore|IN|12.92|79.13|181
Kurashiki|JP|34.58|133.77|212
Campos dos Goytacazes|BR|-21.75|-41.33|135
Angeles City|PH|15.15|120.58|188
Bhātpāra|IN|22.87|88.4|181
Jijiga|ET|9.35|42.8|2
Tula|RU|54.2|37.62|266
Najaf|IQ|32.03|44.35|154
Raleigh|US|35.77|-78.64|120
Imus|PH|14.43|120.94|188
Xichang|CN|27.9|102.26|205
Malegaon|IN|20.55|74.53|181
Zaoyang|CN|32.13|112.75|205
São José do Rio Preto|BR|-20.82|-49.38|135
Caxias do Sul|BR|-29.17|-51.18|135
Karabağlar|TR|38.38|27.13|252
Okene|NG|7.55|6.24|29
Uijeongbu-si|KR|37.74|127.05|204
Bristol|GB|51.46|-2.6|259
East London|ZA|-33.02|27.91|23
Chéngguān Qū|CN|29.64|91.04|205
Yazd|IR|31.9|54.37|210
Hargeysa|SO|9.56|44.06|39
Ōita|JP|33.23|131.6|212
Jincheng|CN|35.5|112.83|205
Hongjiang|CN|27.11|110|205
Modīnagar|IN|28.83|77.57|181
Taoyuan|TW|24.99|121.3|207
Eldoret|KE|0.52|35.27|41
Kansas City|US|39.1|-94.58|77
Yan’an|CN|36.6|109.49|205
Kaliningrad|RU|54.71|20.51|254
Skopje|MK|42|21.43|278
Kupang|ID|-10.17|123.61|187
Vereeniging|ZA|-26.67|27.93|23
The Hague|NL|52.08|4.3|235
Long Beach|US|33.77|-118.19|104
Gaya|IN|24.8|85|181
Iloilo|PH|10.7|122.56|188
Shouguang|CN|36.88|118.74|205
Jingdezhen|CN|29.29|117.21|205
Murcia|ES|37.99|-1.13|261
Mesa|US|33.42|-111.82|124
Halifax|CA|44.64|-63.58|95
Morogoro|TZ|-6.82|37.66|16
Marikina City|PH|14.65|121.11|188
Kenitra|MA|34.26|-6.58|13
Seeb|OM|23.67|58.19|189
Cilegon|ID|-6.01|106.05|174
Mykolayiv|UA|46.98|31.99|256
Fukuyama|JP|34.48|133.37|212
Staten Island|US|40.56|-74.14|120
Nanping|CN|26.64|118.17|205
Pereira|CO|4.81|-75.69|70
Ciudad Apodaca|MX|25.78|-100.19|116
São João de Meriti|BR|-22.8|-43.37|135
Ambattur|IN|13.1|80.16|181
Kanazawa|JP|36.6|136.62|212
Gonder|ET|12.6|37.47|2
Mandaluyong City|PH|14.58|121.04|188
Mixco|GT|14.63|-90.61|92
Paju|KR|37.76|126.77|204
Jardim Presidente Dutra|BR|-23.43|-46.43|135
Longshan|CN|42.89|125.14|205
Ikare|NG|7.53|5.75|29
Nova Vida|AO|-8.91|13.22|32
Vũng Tàu|VN|10.35|107.08|171
Maracay|VE|10.25|-67.59|74
Tamale|GH|9.4|-0.84|1
Heyuan|CN|23.73|114.68|205
Dĩ An|VN|10.91|106.77|171
Kira|UG|0.4|32.63|25
Esna|EG|25.29|32.55|12
Huangshan|CN|29.71|118.31|205
Ḩamāh|SY|35.13|36.76|164
Jalgaon|IN|21|75.57|181
Kurnool|IN|15.83|78.04|181
Yola|NG|9.21|12.48|29
Tieling|CN|42.29|123.84|205
Rạch Giá|VN|10.01|105.08|171
Amagasaki|JP|34.72|135.42|212
Manado|ID|1.48|124.85|187
Santo Domingo de los Colorados|EC|-0.25|-79.18|93
Ţarţūs|SY|34.89|35.89|164
Mek'ele|ET|13.5|39.48|2
Nazrēt|ET|8.55|39.27|2
Colorado Springs|US|38.83|-104.82|83
Huancayo|PE|-12.07|-75.21|103
Al Hillah|IQ|32.46|44.42|154
Mbandaka|CD|0.05|18.26|28
Malanje|AO|-9.54|16.34|32
Namp’o|KP|38.74|125.41|197
Ciudad General Escobedo|MX|25.8|-100.32|116
Bacolod City|PH|10.67|122.95|188
Virginia Beach|US|36.85|-75.98|120
Wafangdian|CN|39.62|122.01|205
Mansilingan|PH|10.63|122.98|188
Kahama|TZ|-3.83|32.6|16
Hsinchu|TW|24.8|120.97|207
Katsushika|JP|35.73|139.85|212
Bornova|TR|38.48|27.24|252
Rāmgundam|IN|18.8|79.45|181
Batman|TR|37.89|41.13|252
Yongji|CN|34.87|110.44|205
Lishui|CN|28.46|119.91|205
Udaipur|IN|24.59|73.71|181
Warder|ET|6.97|45.34|2
Wenshan City|CN|23.36|104.25|205
Eslamshahr|IR|35.55|51.24|210
Juba|SS|4.85|31.58|24
Muratpaşa|TR|36.89|30.76|252
Bắc Giang|VN|21.27|106.19|157
Şanlıurfa|TR|37.17|38.79|252
Kursk|RU|51.73|36.18|266
Maheshtala|IN|22.51|88.25|181
Nam Định|VN|20.43|106.18|157
Constantine|DZ|36.37|6.61|3
Patiāla|IN|30.34|76.39|181
Boksburg|ZA|-26.21|28.26|23
Basuo|CN|19.1|108.67|205
Campina Grande|BR|-7.23|-35.88|88
Ensenada|MX|31.87|-116.6|142
Elazığ|TR|38.67|39.22|252
Jundiaí|BR|-23.19|-46.88|135
Xochimilco|MX|19.25|-99.1|114
Shyamnagar|IN|22.83|88.37|181
Dasmariñas|PH|14.33|120.94|188
Zhangjiajie|CN|29.13|110.48|205
Mataram|ID|-8.58|116.12|187
Korhogo|CI|9.46|-5.63|0
Piracicaba|BR|-22.73|-47.65|135
Fujisawa|JP|35.35|139.48|212
Bissau|GW|11.86|-15.6|8
Zhongxiang|CN|31.17|112.58|205
Sandakan|MY|5.84|118.12|184
Mawlamyine|MM|16.49|97.63|218
Laval|CA|45.57|-73.69|143
Palma|ES|39.57|2.65|261
Montes Claros|BR|-16.73|-43.86|135
Sunch’ŏn|KP|39.43|125.93|197
Sultangazi|TR|41.11|28.87|252
Uyo|NG|5.05|7.93|29
Bei’an|CN|48.27|126.6|205
Davangere|IN|14.47|75.93|181
Macheng|CN|31.18|115.02|205
Ado-Ekiti|NG|7.62|5.22|29
Manizales|CO|5.07|-75.51|70
Masan|KR|35.13|126.83|204
Buôn Ma Thuột|VN|12.67|108.04|171
Stavropol|RU|45.03|41.96|266
Shuozhou|CN|39.32|112.42|205
Kashiwa|JP|35.86|139.98|212
Ogbomoso|NG|8.13|4.24|29
Tel Aviv|IL|32.08|34.78|176
Buenaventura|CO|3.58|-77|70
Welkom|ZA|-27.98|26.74|23
Sham Shui Po|HK|22.33|114.16|172
Machida|JP|35.54|139.45|212
Zagazig|EG|30.59|31.5|12
Vinnytsya|UA|49.23|28.47|256
Ismailia|EG|30.6|32.27|12
Ningde|CN|26.66|119.52|205
Akola|IN|20.71|77|181
Kima Kieza|AO|-8.83|13.3|32
Cusco|PE|-13.53|-71.97|103
Jiuquan|CN|39.74|98.52|205
Veracruz|MX|19.18|-96.14|114
Bryansk|RU|53.27|34.32|266
Maltepe|TR|40.94|29.16|252
Sumgayit|AZ|40.59|49.67|156
Tando Bago|PK|24.79|68.97|179
Kuala Terengganu|MY|5.33|103.14|183
Toyota|JP|35.08|137.15|212
Matadi|CD|-5.84|13.46|28
Al Kharj|SA|24.16|47.33|201
Wong Tai Sin|HK|22.35|114.18|172
Minna|NG|9.62|6.55|29
Mandaluyong|PH|14.58|121.04|188
Xalapa de Enríquez|MX|19.53|-96.92|114
Rajpur Sonarpur|IN|22.44|88.43|181
Bratislava|SK|48.15|17.11|241
Taman Petaling|MY|3.2|101.65|183
Shinagawa|JP|33.64|133.01|212
Al Ḩasakah|SY|36.5|40.75|164
Luxor|EG|25.7|32.64|12
London|CA|42.98|-81.23|143
Awasa|ET|7.06|38.48|2
Chimoio|MZ|-19.12|33.48|36
Tando Allahyar|PK|25.46|68.72|179
Daloa|CI|6.88|-6.45|0
Bogura|BD|24.85|89.37|165
Barra da Tijuca|BR|-23|-43.37|135
Dingxi|CN|35.57|104.62|205
Bamenda|CM|5.96|10.15|18
Tver|RU|56.86|35.9|266
Thái Nguyên|VN|21.59|105.85|157
Boa Vista|BR|2.82|-60.67|69
Rio Branco|BR|-9.97|-67.81|131
Oakland|US|37.8|-122.27|104
Christchurch|NZ|-43.53|172.63|303
Korba|IN|22.35|82.7|181
Takamatsu|JP|34.33|134.05|212
Kowloon City|HK|22.33|114.19|172
Santos|BR|-23.96|-46.33|135
Tirana|AL|41.33|19.82|282
Petrolina|BR|-9.4|-40.5|129
Mauá|BR|-23.67|-46.46|135
San Juan|PR|18.47|-66.11|128
Alor Setar|MY|6.12|100.36|183
Tongchuan|CN|34.9|108.95|205
Pasay|PH|14.54|121|188
Nuevo Laredo|MX|27.48|-99.52|111
Toyama|JP|36.7|137.22|212
Tétouan|MA|35.58|-5.37|13
Zürich|CH|47.37|8.55|291
Beylikdüzü|TR|40.98|28.64|252
Việt Trì|VN|21.32|105.4|157
Azcapotzalco|MX|19.49|-99.19|114
Tampa|US|27.95|-82.46|120
Bunamwaya|UG|0.25|32.56|25
Magnitogorsk|RU|53.4|59.01|219
Tulsa|US|36.15|-95.99|77
Jhānsi|IN|25.46|78.58|181
Tseung Kwan O|HK|22.33|114.25|172
Ciudad Bolívar|VE|8.12|-63.55|74
Kampung Kangkar Teberau|MY|1.53|103.75|183
Koumassi|CI|5.3|-3.97|0
San Nicolás de los Garza|MX|25.74|-100.3|116
Guyuan|CN|36.01|106.28|205
Minneapolis|US|44.98|-93.26|77
Jayapura|ID|-2.53|140.72|175
Thoothukudi|IN|8.77|78.13|181
Ardabīl|IR|38.25|48.29|210
Ballari|IN|15.14|76.92|181
Chaoyang|CN|41.57|120.46|205
Gaza|PS|31.5|34.47|169
Maringá|BR|-23.43|-51.94|135
Yokosuka|JP|35.28|139.67|212
Kom Ombo|EG|24.48|32.95|12
Nagasaki|JP|32.75|129.88|212
Gujangbagh|CN|37.11|79.93|205
Tonalá|MX|20.62|-103.24|114
Zhijiang|CN|30.42|111.75|205
Panama City|PA|8.99|-79.52|122
Uvira|CD|-3.4|29.14|33
Hirakata|JP|34.81|135.65|212
Ivanovo|RU|57|40.97|266
Cumaná|VE|10.46|-64.18|74
Newcastle|ZA|-27.76|29.93|23
Gumi|KR|36.11|128.34|204
Brno|CZ|49.2|16.61|270
Jixi|CN|45.29|130.96|205
Diadema|BR|-23.69|-46.62|135
Kuching|MY|1.55|110.33|184
Gifu|JP|35.42|136.76|212
Caruaru|BR|-8.28|-35.98|129
Tongling|CN|30.95|117.78|205
Tarlac City|PH|15.48|120.6|188
Toyonaka|JP|34.78|135.47|212
Kassala|SD|15.45|36.4|26
Miyazaki|JP|31.92|131.42|212
Lekki|NG|6.45|3.48|29
Antofagasta|CL|-23.65|-70.4|133
Bhāgalpur|IN|25.24|86.97|181
Agartala|IN|23.84|91.28|181
Bida|NG|9.08|6.01|29
Bunia|CD|1.56|30.25|33
Antakya|TR|36.21|36.16|252
Quận Mười|VN|10.77|106.67|171
Sunshine Coast|AU|-26.66|153.08|230
Kisumu|KE|-0.1|34.76|41
Luhansk|UA|48.57|39.31|256
Bengkulu|ID|-3.8|102.27|174
Barinas|VE|8.62|-70.23|74
Hancheng|CN|35.46|110.43|205
Vitória da Conquista|BR|-14.87|-40.84|65
Wichita|US|37.69|-97.34|77
Al Hoceïma|MA|35.25|-3.94|13
Szczecin|PL|53.43|14.55|289
Delmas|HT|18.54|-72.3|125
Liaozhong|CN|41.51|122.72|205
Vila Velha|BR|-20.33|-40.29|135
Bologna|IT|44.49|11.34|272
Sejong|KR|36.59|127.29|204
Cazenga|AO|-8.84|13.28|32
Samsun|TR|41.28|36.34|252
Tallinn|EE|59.44|24.75|281
Tanga|TZ|-5.07|39.1|16
El Obeid|SD|13.18|30.22|26
Lobito|AO|-12.36|13.54|32
Saurimo|AO|-9.66|20.39|32
Bauru|BR|-22.31|-49.06|135
Bello|CO|6.34|-75.56|70
Pasto|CO|1.21|-77.28|70
Gaomi|CN|36.38|119.75|205
Santa Fe|AR|-31.65|-60.71|57
San-Pédro|CI|4.75|-6.64|0
Gauriganj|IN|26.21|81.69|181
Makurdi|NG|7.73|8.52|29
Palu|ID|-0.91|119.87|187
Takoradi|GH|4.9|-1.76|1
Samut Prakan|TH|13.6|100.6|157
Arlington|US|32.74|-97.11|77
Khamis Mushait|SA|18.3|42.73|201
Ambato|EC|-1.25|-78.62|93
Carapicuíba|BR|-23.52|-46.84|135
Ojo de Agua|MX|19.68|-99.01|114
Windhoek|NA|-22.56|17.08|50
Abomey-Calavi|BJ|6.45|2.36|46
Bochum|DE|51.48|7.22|240
Suita|JP|34.76|135.52|212
Chak Jhumra|PK|31.57|73.18|179
Kahramanmaraş|TR|37.58|36.93|252
Chongzuo|CN|22.38|107.37|205
Okazaki|JP|34.95|137.17|212
Xico|MX|19.28|-98.94|114
Iztacalco|MX|19.4|-99.1|114
Kākināda|IN|16.96|82.24|181
Betim|BR|-19.97|-44.2|135
Las Palmas de Gran Canaria|ES|28.1|-15.42|222
Cotabato|PH|7.22|124.25|188
Bawshar|OM|23.58|58.4|189
Latur|IN|18.4|76.57|181
Tanzhou|CN|22.26|113.47|205
Wellington|NZ|-41.29|174.78|303
Mazatlán|MX|23.22|-106.42|112
Nizhny Tagil|RU|57.92|59.97|219
Irapuato|MX|20.67|-101.36|114
Ichinomiya|JP|35.3|136.8|212
Aswān|EG|24.09|32.9|12
Savar|BD|23.85|90.25|165
Iaşi|RO|47.17|27.6|243
Krugersdorp|ZA|-26.09|27.78|23
Pānihāti|IN|22.69|88.37|181
Shibganj|BD|25|89.32|165
Caucaia|BR|-3.74|-38.65|88
Iquitos|PE|-3.75|-73.25|103
Toyohashi|JP|34.77|137.38|212
Hechuan|CN|29.99|106.26|205
Pétionville|HT|18.51|-72.29|125
Utrecht|NL|52.09|5.12|235
Rajamahendravaram|IN|17.01|81.78|181
Cariacica|BR|-20.26|-40.42|135
Yogyakarta|ID|-7.8|110.36|174
Dhule|IN|20.9|74.78|181
Yanzhou|CN|35.55|116.83|205
Minato|JP|34.22|135.15|212
Puchong|MY|3|101.62|183
Ondo|NG|7.09|4.84|29
Pingyin|CN|36.28|116.45|205
Rohtak|IN|28.89|76.59|181
Bhawana|PK|31.57|72.65|179
Rustenburg|ZA|-25.67|27.24|23
Bakersfield|US|35.37|-119.02|104
Xuanhua|CN|40.61|115.06|205
Emalahleni|ZA|-25.87|29.23|23
Bafoussam|CM|5.48|10.42|18
Thủ Dầu Một|VN|10.98|106.65|171
Takasaki|JP|36.33|139.02|212
Seremban|MY|2.73|101.94|183
Miguel Hidalgo|MX|19.43|-99.2|114
Nagano|JP|36.65|138.18|212
Tawau|MY|4.24|117.89|184
Cardiff|GB|51.48|-3.18|259
Dachang|CN|31.31|121.42|205
Đống Đa|VN|21.01|105.83|157
Chitungwiza|ZW|-18.01|31.08|22
Fenghuang|CN|27.94|109.6|205
Umuahia|NG|5.52|7.49|29
Puerto La Cruz|VE|10.21|-64.63|74
Uşak|TR|38.67|29.41|252
Bharatpur|NP|27.68|84.44|180
Itaquaquecetuba|BR|-23.49|-46.35|135
Natore|BD|24.41|88.99|165
6th of October City|EG|29.82|31.05|12
Leicester|GB|52.64|-1.13|259
Cascavel|BR|-24.96|-53.46|135
Canberra|AU|-35.28|149.13|234
Avellaneda|AR|-34.66|-58.37|55
Praia Grande|BR|-24.01|-46.4|135
Nara-shi|JP|34.69|135.8|212
Florence|IT|43.78|11.25|272
Ahilyanagar|IN|19.09|74.74|181
Kollam|IN|8.88|76.58|181
Huanggang|CN|30.45|114.87|205
Bradford|GB|53.79|-1.75|259
Sukabumi|ID|-6.92|106.93|174
Bilāspur|IN|22.08|82.16|181
Malabon|PH|14.67|120.94|188
Franca|BR|-20.54|-47.4|135
Cleveland|US|41.5|-81.7|120
Iseyin|NG|7.97|3.6|29
Etobicoke|CA|43.64|-79.57|143
Yenagoa|NG|4.93|6.27|29
Gboko|NG|7.32|9|29
Samba|AO|-8.88|13.2|32
Olinda|BR|-8.01|-34.86|129
Pyeongtaek|KR|36.99|127.09|204
Petare|VE|10.48|-66.81|74
Bến Cát|VN|11.15|106.6|171
Anqiu|CN|36.43|119.19|205
Alanya|TR|36.54|32|252
Larkana|PK|27.56|68.21|179
Al Qadarif|SD|14.03|35.38|26
Hrodna|BY|53.68|23.83|264
Cibinong|ID|-6.48|106.85|174
Nawabshah|PK|26.24|68.4|179
New Orleans|US|29.95|-90.08|77
Keelung|TW|25.13|121.74|207
Malmö|SE|55.61|13|280
Jizhou|CN|37.55|115.57|205
Manukau City|NZ|-36.99|174.88|303
Maradi|NE|13.5|7.1|43
Burewala|PK|30.17|72.65|179
Ataşehir|TR|40.98|29.12|252
Blumenau|BR|-26.92|-49.07|135
Nanqiao|CN|30.92|121.45|205
Mingora|PK|34.78|72.36|179
Santarém|BR|-2.44|-54.71|132
Wuppertal|DE|51.26|7.15|240
Ulan-Ude|RU|51.83|107.6|173
Huocheng|CN|44.05|80.87|205
Ijebu Ode|NG|6.82|3.92|29
Maseru|LS|-29.32|27.48|37
Bhilwara|IN|25.35|74.64|181
Aurora|US|39.73|-104.83|83
Viciebsk|BY|55.19|30.2|264
Sultanbeyli|TR|40.96|29.27|252
Taraz|KZ|42.9|71.37|149
Yangsan|KR|35.34|129.03|204
San Jose del Monte|PH|14.81|121.05|188
Abū al-Kahṣīb|IQ|30.44|47.88|154
Gwangmyeong|KR|37.48|126.87|204
Zanjan|IR|36.68|48.5|210
Neiva|CO|2.93|-75.28|70
Iwaki|JP|37.05|140.88|212
Vladimir|RU|56.14|40.4|266
Tete|MZ|-16.16|33.59|36
Bacoor|PH|14.46|120.94|188
Uberaba|BR|-19.75|-47.93|135
Wakayama|JP|34.23|135.17|212
Brahmapur|IN|19.31|84.79|181
Fengshan|TW|22.63|120.36|207
Fatih|TR|41.02|28.94|252
Misratah|LY|32.38|15.09|48
Cuíto|AO|-12.38|16.93|32
Benito Juarez|MX|19.4|-99.16|114
Qyzylorda|KZ|44.85|65.51|200
Sinjhoro|PK|26.03|68.81|179
Kawagoe|JP|35.91|139.49|212
Takatsuki|JP|34.85|135.62|212
Muzaffarpur|IN|26.12|85.39|181
Tapachula de Córdova y Ordóñez|MX|14.91|-92.26|113
Lhoka|CN|29.24|91.77|205
Villahermosa|MX|17.99|-92.94|113
Setapak|MY|3.21|101.73|183
Mahilioŭ|BY|53.91|30.34|264
Bandar Abbas|IR|27.19|56.28|210
Ras Al Khaimah|AE|25.79|55.94|167
Cabimas|VE|10.4|-71.45|74
Kendari|ID|-3.98|122.52|187
Honolulu|US|21.31|-157.86|309
Anaheim|US|33.84|-117.91|104
Tarsus|TR|36.92|34.89|252
Pengze|CN|29.9|116.55|205
Bahir Dar|ET|11.59|37.39|2
Punāsa|IN|22.24|76.39|181
Xilinhot|CN|43.94|116.07|205
São José dos Pinhais|BR|-25.53|-49.21|135
Quelimane|MZ|-17.88|36.89|36
Arkhangel’sk|RU|64.55|40.55|266
Muzaffarnagar|IN|29.47|77.7|181
Hulunbuir|CN|49.21|119.76|205
Dumai|ID|1.67|101.44|174
Sikasso|ML|11.32|-5.67|5
Sanandaj|IR|35.31|47|210
Chita|RU|52.04|113.49|162
San Pedro|PH|14.36|121.05|188
Alicante|ES|38.35|-0.48|261
Bimbo|CF|4.26|18.42|6
Kalemyo|MM|23.19|94.06|218
Belfast|GB|54.6|-5.93|259
Long Bien|VN|21.03|105.9|157
Camagüey|CU|21.38|-77.92|96
Bilbao|ES|43.26|-2.93|261
Ambon|ID|-3.7|128.18|175
Brest|BY|52.11|23.72|264
Ribeirão das Neves|BR|-19.77|-44.09|135
Chifeng|CN|42.27|118.96|205
Central Coast|AU|-33.43|151.37|234
Corrientes|AR|-27.47|-58.83|57
Hŭngnam|KP|39.84|127.63|197
Gwagwalada|NG|8.94|7.08|29
Avadi|IN|13.11|80.11|181
Yunlong|CN|34.25|117.25|205
Koshigaya|JP|35.89|139.79|212
Coventry|GB|52.41|-1.51|259
Belgorod|RU|50.6|36.58|266
Toamasina|MG|-18.15|49.4|292
Logan City|AU|-27.64|153.11|230
Ōtsu|JP|35|135.87|212
Kosti|SD|13.16|32.66|26
Qitaihe|CN|45.77|131|205
Doha|QA|25.29|51.53|198
Kadapa|IN|14.48|78.82|181
Nakano|JP|35.7|139.67|212
Cirebon|ID|-6.71|108.56|174
Turmero|VE|10.23|-67.47|74
Tokorozawa|JP|35.8|139.47|212
Cabanatuan City|PH|15.49|120.97|188
Pizhou|CN|34.31|117.95|205
Dire Dawa|ET|9.59|41.87|2
Annaba|DZ|36.9|7.77|3
Nice|FR|43.7|7.27|268
Iligan|PH|8.23|124.24|188
Soledad|CO|10.92|-74.76|70
Temara|MA|33.93|-6.91|13
Paulista|BR|-7.94|-34.87|129
Obalende|NG|6.45|3.42|29
Kukatpally|IN|17.48|78.41|181
Laixi|CN|36.86|120.53|205
Dihok|IQ|36.87|42.99|154
Kaluga|RU|54.53|36.27|266
Bắc Từ Liêm|VN|21.07|105.75|171
Celaya|MX|20.52|-100.81|114
Serekunda|GM|13.44|-16.68|7
Kafrul|BD|23.79|90.37|165
Karşıyaka|TR|38.46|27.11|252
Port-Vladimir|RU|69.42|33.11|266
Makiyivka|UA|48.05|37.93|256
Cuernavaca|MX|18.93|-99.23|114
Markham|CA|43.87|-79.27|143
São Vicente|BR|-23.96|-46.39|135
Kaesŏng|KP|37.97|126.55|197
Tungi|BD|23.89|90.4|165
Randburg|ZA|-26.09|28|23
Safi|MA|32.3|-9.24|13
Simferopol|UA|44.96|34.11|277
Lublin|PL|51.25|22.57|289
Pelotas|BR|-31.77|-52.34|135
San José|CR|9.93|-84.08|80
Orlando|US|28.54|-81.38|120
Viña del Mar|CL|-33.02|-71.55|133
Qazvin|IR|36.27|50|210
Asahikawa|JP|43.77|142.36|212
Kāmārhāti|IN|22.67|88.37|181
Tepic|MX|21.51|-104.89|112
Wŏnju|KR|37.35|127.95|204
Wad Medani|SD|14.4|33.52|26
Quận Mười Một|VN|10.76|106.64|171
Nukus|UZ|42.46|59.61|203
Konak|TR|38.4|27.1|252
Maebashi|JP|36.4|139.08|212
Kita|JP|35.75|139.73|212
Ciudad Victoria|MX|23.74|-99.14|116
Soledad de Graciano Sánchez|MX|22.19|-100.94|114
Kochi|JP|33.55|133.53|212
Bielefeld|DE|52.03|8.53|240
Blida|DZ|36.47|2.83|3
Kwai Chung|HK|22.37|114.14|172
Mandaue City|PH|10.32|123.92|188
Ganja|AZ|40.68|46.36|156
Khorramshahr|IR|30.44|48.18|210
Bonn|DE|50.73|7.1|240
Mathura|IN|27.5|77.67|181
Hechi|CN|24.69|108.08|205
Bydgoszcz|PL|53.12|18.01|289
Smolensk|RU|54.78|32.05|266
Oral|KZ|51.25|51.43|194
Khorramabad|IR|33.49|48.36|210
Soyapango|SV|13.71|-89.14|87
Tongshan|CN|34.18|117.16|205
Guédiawaye|SN|14.77|-17.4|15
Plovdiv|BG|42.15|24.75|279
Ciudad Obregón|MX|27.49|-109.94|97
Wŏnsan|KP|39.15|127.44|197
Pavlodar|KZ|52.28|76.97|149
Chānda|IN|19.95|79.3|181
Canoas|BR|-29.92|-51.18|135
Kōriyama|JP|37.4|140.38|212
Sochi|RU|43.6|39.72|266
Aksaray|TR|38.37|34.03|252
Vijayapura|IN|16.82|75.72|181
Chipata|ZM|-13.63|32.65|34
Chongjin|KP|41.8|129.78|197
Yanji|CN|42.89|129.5|205
Roodepoort|ZA|-26.16|27.87|23
Pucallpa|PE|-8.38|-74.55|103
Mogi das Cruzes|BR|-23.52|-46.19|135
Córdoba|ES|37.89|-4.77|261
Birkenhead|GB|53.39|-3.01|259
Nantes|FR|47.22|-1.55|268
Ilesa|NG|7.63|4.74|29
Pekalongan|ID|-6.89|109.68|174
Bhatara|BD|23.8|90.45|165
Espoo|FI|60.21|24.65|250
Kikuyu|KE|-1.25|36.66|41
Kluang|MY|2.03|103.32|183
Lincang|CN|23.88|100.09|205
Nottingham|GB|52.95|-1.15|259
Ramiros|AO|-9.06|13.05|32
Al ‘Amārah|IQ|31.84|47.14|154
Volzhsky|RU|48.79|44.78|288
Vaughan|CA|43.84|-79.5|143
Xingyi|CN|25.1|104.91|205
Shivamogga|IN|13.93|75.57|181
Alwar|IN|27.56|76.62|181
Uíge|AO|-7.61|15.06|32
Taubaté|BR|-23.03|-45.56|135
Ixtapaluca|MX|19.31|-98.88|114
Osh|KG|40.53|72.8|160
Portoviejo|EC|-1.06|-80.45|93
Villavicencio|CO|4.13|-73.63|70
Man’gyŏngdae-ri|KP|38.99|125.66|197
Camaçari|BR|-12.7|-38.32|65
San Miguelito|PA|9.05|-79.47|122
Shāhjānpur|IN|27.88|79.91|181
Lexington|US|37.99|-84.48|120
Tantou|CN|22.75|113.83|205
Suzano|BR|-23.54|-46.31|135
Anápolis|BR|-16.33|-48.95|135
Kaech’ŏn|KP|39.7|125.89|197
Jūnāgadh|IN|21.52|70.46|181
Islington|GB|51.54|-0.1|259
Hoa Lư|VN|20.26|105.98|157
Holguín|CU|20.89|-76.26|96
Öskemen|KZ|49.97|82.61|149
Tsuen Wan|HK|22.37|114.11|172
Zinder|NE|13.81|8.99|43
Saransk|RU|54.18|45.17|266
Al Diwaniyah|IQ|31.99|44.93|154
Varna|BG|43.22|27.91|279
Hafizabad|PK|32.07|73.69|179
Marne La Vallée|FR|48.84|2.64|268
Palangkaraya|ID|-2.21|113.92|196
Damanhur|EG|31.03|30.47|12
Chiniot|PK|31.72|72.98|179
Popayán|CO|2.44|-76.61|70
Reading|GB|51.46|-0.97|259
Geita|TZ|-2.87|32.23|16
Constanţa|RO|44.18|28.63|243
New Delhi|IN|28.62|77.21|181
Thessaloníki|GR|40.64|22.93|238
Thiès|SN|14.79|-16.93|15
Naha|JP|26.21|127.68|212
Riverside|US|33.95|-117.4|104
Baicheng|CN|45.62|122.83|205
Chimbote|PE|-9.08|-78.59|103
Bari|IT|41.12|16.87|272
Barueri|BR|-23.51|-46.88|135
Corpus Christi|US|27.8|-97.4|77
Thrissur|IN|10.52|76.22|181
Cherepovets|RU|59.13|37.9|266
Eloy Alfaro|EC|-2.17|-79.84|93
Al-Kut|IQ|32.51|45.82|154
Muar|MY|2.04|102.57|183
Şişli|TR|41.06|28.99|252
Lexington-Fayette|US|38.05|-84.46|120
Maroua|CM|10.59|14.32|18
Kingston upon Hull|GB|53.74|-0.34|259
Preston|GB|53.76|-2.7|259
Lianshan|CN|40.76|120.85|205
Denizli|TR|37.77|29.09|252
Ikeja|NG|6.6|3.34|29
New Cairo|EG|30.03|31.47|12
Vitória|BR|-20.32|-40.34|135
Palmira|CO|3.53|-76.3|70
Vologda|RU|59.22|39.88|266
Iligan City|PH|8.25|124.4|188
Catania|IT|37.49|15.07|272
Nizāmābād|IN|18.67|78.1|181
Cincinnati|US|39.13|-84.51|120
Percut|ID|3.63|98.86|174
Coatzacoalcos|MX|18.15|-94.44|114
Santa Ana|US|33.75|-117.87|104
Sariwŏn-si|KP|38.51|125.76|197
Botshabelo|ZA|-29.27|26.73|23
Butuan|PH|8.95|125.54|188
Shahrīār|IR|35.66|51.06|210
Qods|IR|35.72|51.11|210
Gia Lâm|VN|21.02|105.94|157
Kurgan|RU|55.45|65.34|219
Tampico|MX|22.29|-97.88|116
Akowonjo|NG|6.61|3.31|29
Cabuyao|PH|14.27|121.13|188
Tabora|TZ|-5.02|32.83|16
Kasugai|JP|35.25|136.97|212
An Nhơn|VN|13.89|109.11|171
Alimosho|NG|6.61|3.3|29
Ciudad Benito Juárez|MX|25.65|-100.09|116
Münster|DE|51.96|7.63|240
Mannheim|DE|49.49|8.47|240
Karawang|ID|-6.31|107.32|174
Akita|JP|39.72|140.12|212
Tumkūr|IN|13.34|77.1|181
Chinju|KR|35.19|128.08|204
Parbhani|IN|19.27|76.77|181
Hisar|IN|29.15|75.72|181
Iksan|KR|35.94|126.95|204
Fīrozābād|IN|27.15|78.4|181
Palmas|BR|-10.17|-48.33|54
Vladikavkaz|RU|43.04|44.67|266
Port-de-Paix|HT|19.94|-72.83|125
Damietta|EG|31.42|31.81|12
Posadas|AR|-27.39|-55.92|57
Parauapebas|BR|-6.07|-49.9|67
Brakpan|ZA|-26.24|28.37|23
Stockton|US|37.96|-121.29|104
Juazeiro do Norte|BR|-7.21|-39.32|88
Yokkaichi|JP|34.97|136.62|212
Kulti|IN|23.73|86.84|181
Tláhuac|MX|19.29|-99.01|114
Sapele|NG|5.89|5.68|29
Kashan|IR|33.98|51.43|210
Kāshān|IR|34|51.44|210
Pittsburgh|US|40.44|-80|120
Armenia|CO|4.54|-75.67|70
Santa Catarina|MX|25.67|-100.46|116
Sumbawanga|TZ|-7.97|31.62|16
Orël|RU|52.97|36.08|266
Akashi|JP|34.66|135.01|212
Hai Bà Trưng|VN|21.01|105.85|157
Kurume|JP|33.32|130.52|212
Graz|AT|47.07|15.44|286
Saint Paul|US|44.94|-93.09|77
Nghi Sơn|VN|19.33|105.82|157
Karnāl|IN|29.69|76.98|181
Changyi|CN|36.85|119.39|205
Ciudad del Este|PY|-25.5|-54.65|64
Rosetta|EG|31.4|30.42|12
Barddhamān|IN|23.26|87.86|181
Kediri|ID|-7.82|112.02|174
Solwezi|ZM|-12.17|26.39|34
Augsburg|DE|48.37|10.9|240
Valladolid|ES|41.66|-4.72|261
Miri|MY|4.4|113.99|184
Xinyi|CN|34.38|118.35|205
Mardan|PK|34.2|72.05|179
Surgut|RU|61.26|73.42|219
Swansea|GB|51.62|-3.94|259
San Pablo|PH|14.07|121.33|188
Newcastle upon Tyne|GB|54.97|-1.61|259
Gundupālaiyam|IN|11.94|79.8|181
Várzea Grande|BR|-15.65|-56.13|81
Gatineau|CA|45.48|-75.7|143
Yangshuo|CN|24.78|110.49|205
Biñan|PH|14.34|121.08|188
Winejok|SS|9.01|27.57|24
Mérida|VE|8.58|-71.17|74
Linqu|CN|36.52|118.54|205
Uruapan|MX|19.42|-102.06|114
Pātan|NP|27.68|85.31|180
Fergana|UZ|40.38|71.78|208
Bahía Blanca|AR|-38.72|-62.27|55
Santol|PH|15.16|120.57|188
Kaolack|SN|14.15|-16.07|15
Jember|ID|-8.17|113.7|174
Aomori|JP|40.82|140.73|212
Bārāsat|IN|22.72|88.48|181
Mulugu|IN|18.19|79.94|181
Foz do Iguaçu|BR|-25.55|-54.59|135
Bihār Sharīf|IN|25.2|85.52|181
Zaxo|IQ|37.15|42.69|154
Tegal|ID|-6.87|109.14|174
Grozny|RU|43.31|45.69|266
Boma|CD|-5.85|13.05|28
Bāli|IN|22.65|88.34|181
Pu'er|CN|22.79|100.97|205
Rāmpur|IN|28.81|79.03|181
Darbhanga|IN|26.15|85.9|181
Panipat|IN|29.39|76.97|181
Mwene|CD|-9.82|22.87|33
Białystok|PL|53.13|23.16|289
São José|BR|-27.62|-48.63|135
Rufisque|SN|14.72|-17.27|15
Murmansk|RU|68.97|33.1|266
Tirupati|IN|13.64|79.42|181
Southend-on-Sea|GB|51.54|0.71|259
Petrópolis|BR|-22.5|-43.18|135
Guarujá|BR|-23.99|-46.26|135
Itajaí|BR|-26.91|-48.66|135
Lincoln|US|40.8|-96.67|77
Phu Quoc|VN|10.22|103.97|171
Baiyin|CN|36.55|104.17|205
Fukushima|JP|37.75|140.47|212
Bergen|NO|60.39|5.32|267
Greater Noida|IN|28.5|77.54|181
Noida|IN|28.58|77.33|181
Tambov|RU|52.74|41.44|266
Vigo|ES|42.23|-8.72|261
Aizawl|IN|23.73|92.72|181
Banjarbaru|ID|-3.44|114.84|187
Thanh Xuân|VN|20.99|105.8|157
Al Hufūf|SA|25.36|49.59|201
Cholula|MX|19.06|-98.3|114
Gandhinagar|IN|23.22|72.68|181
Semey|KZ|50.42|80.25|149
Cầu Giấy|VN|21.03|105.8|157
Dindigul|IN|10.37|77.98|181
Ponta Grossa|BR|-25.09|-50.16|135
Gaozhou|CN|21.92|110.86|205
Kamoke|PK|31.98|74.22|179
Limeira|BR|-22.56|-47.4|135
Thanjavur|IN|10.79|79.14|181
Kariega|ZA|-33.76|25.4|23
Adıyaman|TR|37.76|38.28|252
Al Mubarraz|SA|25.41|49.59|201
Resistencia|AR|-27.46|-58.99|57
Morioka|JP|39.7|141.15|212
Atyrau|KZ|47.1|51.88|153
Xiuying|CN|20|110.29|205
San Cristóbal|VE|7.77|-72.24|74
Cileungsi|ID|-6.39|106.96|174
Karīmnagar|IN|18.44|79.13|181
Victoria|CA|48.44|-123.35|145
Anchorage|US|61.22|-149.9|51
Dewas|IN|22.97|76.06|181
Batna|DZ|35.56|6.17|3
Kaunas|LT|54.9|23.91|287
Sonīpat|IN|28.99|77.02|181
Machala|EC|-3.26|-79.96|93
Wiesbaden|DE|50.09|8.24|240
Meads|US|38.41|-82.71|120
Kabwe|ZM|-14.45|28.45|34
Sinŭiju|KP|40.1|124.4|197
Ibaraki|JP|34.82|135.57|212
Bắc Ninh|VN|21.19|106.08|157
Ichalkaranji|IN|16.69|74.46|181
Phú Mỹ|VN|10.63|107.07|171
Ceilândia|BR|-15.81|-48.13|135
Katowice|PL|50.26|19.02|289
Adapazarı|TR|40.78|30.4|252
Cluj-Napoca|RO|46.77|23.6|243
Gunpo|KR|37.37|126.95|204
Songea|TZ|-10.68|35.65|16
Butembo|CD|0.14|29.29|33
Tacna|PE|-18.01|-70.25|103
Tin Shui Wai|HK|22.46|114|172
Long Xuyên|VN|10.39|105.44|171
Bathinda|IN|30.21|74.94|181
Henderson|US|36.04|-114.98|104
Jālna|IN|19.84|75.89|181
Sekondi|GH|4.93|-1.71|1
São Gonçalo|BR|-22.83|-43.05|135
Kyengera|UG|0.3|32.5|25
Greensboro|US|36.07|-79.79|120
Haifa|IL|32.81|35|176
Århus|DK|56.16|10.21|246
Dengzhou|CN|32.68|112.09|205
Artux|CN|39.71|76.18|205
Chuncheon|KR|37.88|127.73|204
Alto Barinas|VE|8.59|-70.23|74
Mbour|SN|14.42|-16.96|15
Brighton|GB|50.83|-0.14|259
Karlsruhe|DE|49.01|8.4|240
Port Moresby|PG|-9.48|147.15|319
Minya|EG|28.09|30.76|12
Plano|US|33.02|-96.7|77
Marabá|BR|-5.38|-49.13|67
Ichihara|JP|35.52|140.08|212
Qibao|CN|31.15|121.36|205
Kirāri Sulemānnagar|IN|28.7|77.06|181
Cainta|PH|14.58|121.12|188
Satna|IN|24.58|80.83|181
Geelong|AU|-38.15|144.36|232
Chernihiv|UA|51.51|31.29|256
Xinyuan|CN|43.43|83.25|205
Chapecó|BR|-27.1|-52.62|135
Ba Vì|VN|21.08|105.38|157
Valparaíso|CL|-33.04|-71.63|133
Ica|PE|-14.08|-75.73|103
Purnia|IN|25.78|87.47|181
Newark|US|40.74|-74.17|120
Itagüí|CO|6.18|-75.6|70
Villa Nicolás Romero|MX|19.63|-99.32|114
Gebze|TR|40.8|29.43|252
Lichinga|MZ|-13.31|35.24|36
Narsingdi|BD|23.92|90.72|165
Zeytinburnu|TR|40.99|28.9|252
Ostrava|CZ|49.83|18.28|270
Sfax|TN|34.74|10.76|49
Zumpango|MX|19.8|-99.1|114
Merkezefendi|TR|37.81|29.04|252
Madison|US|43.07|-89.4|77
Bukhara|UZ|39.77|64.43|203
Wollongong|AU|-34.42|150.89|234
Volta Redonda|BR|-22.52|-44.1|135
St. Louis|US|38.63|-90.2|77
Poltava|UA|49.59|34.55|256
Sumaré|BR|-22.82|-47.27|135
Brāhmanbāria|BD|23.97|91.11|165
Efon-Alaaye|NG|7.66|4.92|29
Binjai|ID|3.6|98.49|174
Pematangsiantar|ID|2.96|99.07|174
Petrozavodsk|RU|61.78|34.35|266
Enshi|CN|30.3|109.48|205
Taganrog|RU|47.24|38.91|266
Santa Teresa del Tuy|VE|10.23|-66.66|74
Quảng Ngãi|VN|15.12|108.79|171
Qarshi|UZ|38.86|65.79|203
Tanghe|CN|32.69|112.83|205
San Francisco Coacalco|MX|19.63|-99.1|114
Sincelejo|CO|9.3|-75.39|70
Kasangati|UG|0.44|32.6|25
Khomeynī Shahr|IR|32.69|51.54|210
Kostroma|RU|57.77|40.93|266
Imphal|IN|24.81|93.94|181
Gagnoa|CI|6.13|-5.95|0
Ulu Bedok|SG|1.33|103.93|206
Bedok New Town|SG|1.33|103.94|206
Owo|NG|7.2|5.59|29
Suncheon|KR|34.95|127.49|204
Fangchenggang|CN|21.77|108.36|205
Komsomolsk-on-Amur|RU|50.55|137.01|216
Abbottabad|PK|34.15|73.21|179
Kaili|CN|26.59|107.98|205
Hakodate|JP|41.78|140.74|212
Yamoussoukro|CI|6.82|-5.28|0
Bab Ezzouar|DZ|36.73|3.18|3
Strasbourg|FR|48.58|7.75|268
Klein|US|30.05|-95.53|77
Saugor|IN|23.84|78.74|181
Neihu|TW|25.08|121.59|207
Tsu|JP|34.73|136.52|212
Xingning|CN|24.15|115.72|205
Linxia Chengguanzhen|CN|35.6|103.21|205
Khmelnytskyi|UA|49.42|26.98|256
Kushinagar|IN|26.74|83.89|181
Saddiqabad|PK|28.31|70.13|179
Loja|EC|-3.99|-79.2|93
Tai Po|HK|22.45|114.17|172
Isfara|TJ|40.13|70.63|168
Luena|AO|-11.78|19.92|32
Taboão da Serra|BR|-23.63|-46.79|135
Istaravshan|TJ|39.91|69|168
Turpan|CN|42.95|89.18|205
Rourkela|IN|22.22|84.86|181
Yao|JP|34.62|135.6|212
Banī Suwayf|EG|29.07|31.1|12
Imperatriz|BR|-5.53|-47.49|88
Nagar Naluākot|BD|24.16|90.77|165
Guantánamo|CU|20.14|-75.21|96
Baguio|PH|16.42|120.59|188
Ar Rayyān|QA|25.29|51.42|198
Polokwane|ZA|-23.9|29.47|23
Ljubljana|SI|46.05|14.51|258
Jalālābād|AF|34.43|70.45|177
Deir ez-Zor|SY|35.34|40.14|164
Gijón|ES|43.54|-5.66|261
Santa Maria|BR|-29.68|-53.81|135
Parnamirim|BR|-5.92|-35.26|88
Hafar Al-Batin|SA|28.43|45.97|201
Kakogawachō-honmachi|JP|34.77|134.83|212
Quận Sáu|VN|10.75|106.65|171
Mỹ Tho|VN|10.36|106.36|171
Mito|JP|36.35|140.45|212
Derby|GB|52.92|-1.48|259
Petaẖ Tiqva|IL|32.09|34.89|176
Dessie|ET|11.13|39.63|2
Hạ Long|VN|20.95|107.07|157
Gelsenkirchen|DE|51.51|7.1|240
Longling County|CN|24.59|98.69|205
Cherkasy|UA|49.44|32.06|256
Malolos|PH|14.84|120.81|188
Southampton|GB|50.9|-1.4|259
Kapar|MY|3.13|101.38|183
Çorum|TR|40.55|34.95|252
Ghulja|CN|43.92|81.32|205
Merlo|AR|-34.67|-58.73|55
Yeosu|KR|34.76|127.66|204
Durg|IN|21.19|81.28|181
Fuling|CN|29.71|107.39|205
Mokpo|KR|34.81|126.39|204
Birgañj|NP|27.02|84.88|180
Yoshkar-Ola|RU|56.64|47.89|266
Russeifa|JO|32.02|36.05|150
Banda Aceh|ID|5.54|95.33|174
Shibīn al Kawm|EG|30.55|31.01|12
Mirpur Khas|PK|25.53|69.01|179
Sengkang New Town|SG|1.39|103.89|206
Floridablanca|CO|7.06|-73.09|70
Tokushima|JP|34.07|134.57|212
Sterlitamak|RU|53.64|55.95|219
Anantapur|IN|14.68|77.61|181
Gyeongsan-si|KR|35.82|128.74|204
Sohag|EG|26.56|31.69|12
Nagaoka|JP|37.45|138.85|212
Saint-Marc|HT|19.11|-72.7|125
Governador Valadares|BR|-18.85|-41.95|135
São Carlos|BR|-22.02|-47.89|135
Bagerhat|BD|22.66|89.79|165
Az-Zuhūr|EG|31.27|32.26|12
Hà Tĩnh|VN|18.34|105.91|157
Saskatoon|CA|52.13|-106.67|130
Chengzhong|CN|30.94|113.55|205
Djelfa|DZ|34.67|3.26|3
Chula Vista|US|32.64|-117.08|104
Shimonoseki|JP|33.96|130.94|212
Toledo|US|41.66|-83.56|120
Ulanhot|CN|46.08|122.08|205
Kibaha|TZ|-6.77|38.92|16
Hulan Ergi|CN|47.2|123.63|205
Bordeaux|FR|44.84|-0.58|268
Aachen|DE|50.78|6.08|240
Gent|BE|51.05|3.72|242
Gravataí|BR|-29.94|-50.99|135
Cité Soleil|HT|18.58|-72.34|125
Mantampay|PH|8.17|124.22|188
Ratlām|IN|23.33|75.04|181
Nogales|MX|31.31|-110.94|97
El Daein|SD|11.46|26.13|26
Donghai|CN|22.95|115.64|205
Dezful|IR|32.38|48.41|210
Gunsan|KR|35.98|126.71|204
Mossoró|BR|-5.19|-37.34|88
Macaé|BR|-22.38|-41.78|135
Rānipet|IN|12.92|79.33|181
Porto-Novo|BJ|6.5|2.6|46
Chernivtsi|UA|48.29|25.93|256
Jersey City|US|40.73|-74.08|120
Manta|EC|-0.95|-80.73|93
Reno|US|39.53|-119.81|104
Bégoua|CF|4.45|18.53|6
Riobamba|EC|-1.67|-78.66|93
Sivas|TR|39.75|37.02|252
Dourados|BR|-22.22|-54.81|72
Rondonópolis|BR|-16.47|-54.64|81
Wolverhampton|GB|52.59|-2.12|259
Huayin|CN|34.57|110.07|205
Pasarkemis|ID|-6.17|106.53|174
Fanling|HK|22.49|114.14|172
Chiayi City|TW|23.48|120.45|207
Dongtai|CN|32.85|120.31|205
Fuchū|JP|35.67|139.48|212
Jurong Town|SG|1.33|103.72|206
Marāgheh|IR|37.39|46.24|210
Marāgheh|IR|35.83|59.63|210
Quilmes|AR|-34.72|-58.25|55
Fukui-shi|JP|36.06|136.22|212
Lal Bahadur Nagar|IN|17.35|78.56|181
Mönchengladbach|DE|51.19|6.44|240
Bagong Silang|PH|14.78|121.04|188
Zhytomyr|UA|50.26|28.68|256
Karamay|CN|45.58|84.89|205
Arrah|IN|25.56|84.66|181
Tongliao|CN|43.61|122.27|205
Bariadi|TZ|-2.8|33.98|16
Antsirabe|MG|-19.87|47.03|292
Chandler|US|33.31|-111.84|124
Yei|SS|4.09|30.68|24
Tampere|FI|61.5|23.79|250
Mahajanga|MG|-15.72|46.32|292
Minato City|JP|35.66|139.75|212
Fort Wayne|US|41.13|-85.13|98
Plymouth|GB|50.37|-4.14|259
Nianbo|CN|36.48|102.42|205
Skardu|PK|35.3|75.63|179
Marawi City|PH|8|124.28|188
Embu das Artes|BR|-23.65|-46.85|135
Qo‘qon|UZ|40.53|70.94|208
Tacloban|PH|11.24|125|188
Rishon LeTsiyyon|IL|31.97|34.79|176
São José de Ribamar|BR|-2.56|-44.06|88
Changle|CN|36.71|118.83|205
Gajuwaka|IN|17.7|83.22|181
Srīpur|BD|24.2|90.47|165
Jining|CN|41.03|113.11|205
Hiratsuka|JP|35.33|139.34|212
Stoke-on-Trent|GB|53|-2.19|259
Buffalo|US|42.89|-78.88|120
Verona|IT|45.44|10.99|272
Ðà Lạt|VN|11.95|108.44|171
San Salvador de Jujuy|AR|-24.19|-65.29|58
Durham|US|35.99|-78.9|120
Etāwah|IN|26.78|79.02|181
Gasteiz / Vitoria|ES|42.85|-2.67|261
Rugao|CN|32.37|120.58|205
Gómez Palacio|MX|25.57|-103.5|116
St. Petersburg|US|27.77|-82.68|120
L'Hospitalet de Llobregat|ES|41.36|2.1|261
Gdynia|PL|54.52|18.53|289
Cilacap|ID|-7.73|109.01|174
Irvine|US|33.67|-117.82|104
Kitchener|CA|43.43|-80.51|143
Suicheng|CN|33.9|117.93|205
Nada|CN|19.52|109.58|205
Los Mochis|MX|25.79|-109|112
Bratsk|RU|56.13|101.61|173
Pachuca de Soto|MX|20.12|-98.73|114
Chingola|ZM|-12.53|27.88|34
Sumy|UA|50.92|34.8|256
Milton Keynes|GB|52.04|-0.76|259
Indaiatuba|BR|-23.09|-47.21|135
Laredo|US|27.51|-99.51|77
Juazeiro|BR|-9.41|-40.5|65
Vila Flor|AO|-8.98|13.31|32
Germiston|ZA|-26.21|28.16|23
Parakou|BJ|9.34|2.63|46
Isiro|CD|2.77|27.62|33
Sari|IR|36.56|53.06|210
Tarakan|ID|3.31|117.59|187
Kenema|SL|7.88|-11.19|20
Oaxaca|MX|17.06|-96.73|114
Mossamedes|AO|-15.2|12.15|32
Al Madīnah|IQ|30.96|47.27|154
Hobart|AU|-42.88|147.33|231
Ikot Ekpene|NG|5.18|7.71|29
Woodlands|SG|1.44|103.79|206
Hanam|KR|37.54|127.21|204
Mueang Nonthaburi|TH|13.86|100.51|157
Muridke|PK|31.8|74.26|179
Saint-Louis|SN|16.02|-16.49|15
Batu Caves|MY|3.24|101.68|183
Novo Hamburgo|BR|-29.68|-51.13|135
Jurong West|SG|1.35|103.72|206
Singkawang|ID|0.91|108.98|196
Cox’s Bāzār|BD|21.44|92.01|165
Cotia|BR|-23.6|-46.92|135
Marg‘ilon|UZ|40.47|71.72|208
Ambarnath|IN|19.2|73.17|181
Godomè|BJ|6.39|2.35|46
Naihāti|IN|22.89|88.42|181
Braşov|RO|45.65|25.61|243
Xuân Lộc|VN|10.93|107.23|171
Richards Bay|ZA|-28.78|32.04|23
Qina|EG|26.16|32.73|12
Bharatpur|IN|27.22|77.49|181
Vantaa|FI|60.29|25.04|250
Porto|PT|41.15|-8.61|257
Kiel|DE|54.32|10.13|240
El Fasher|SD|13.63|25.35|26
Thiès Nones|SN|14.78|-16.97|15
Suihua|CN|46.65|126.97|205
Los Teques|VE|10.35|-67.04|74
Santiago del Estero|AR|-27.8|-64.26|57
Sétif|DZ|36.19|5.41|3
Begusarai|IN|25.42|86.13|181
Borūjerd|IR|33.9|48.75|210
Qarchak|IR|35.43|51.58|210
Afyonkarahisar|TR|38.76|30.54|252
İskenderun|TR|36.59|36.17|252
Maracanaú|BR|-3.88|-38.63|88
Ota|NG|6.69|3.23|29
Thika|KE|-1.03|37.07|41
San Fernando|PH|15.03|120.68|188
Menongue|AO|-14.66|17.69|32
Jacareí|BR|-23.31|-45.97|135
Jimma|ET|7.67|36.83|2
Timişoara|RO|45.75|21.23|243
Santa Clara|CU|22.41|-79.97|96
Iwo|NG|7.64|4.18|29
A Coruña|ES|43.37|-8.4|261
Libertad|PH|8.94|125.5|188
La Paz|MX|24.14|-110.31|112
Kelar|IQ|34.63|45.32|154
Niš|RS|43.32|21.9|239
Singa|SD|13.15|33.93|26
San Bernardo|CL|-33.59|-70.7|133
Sōka|JP|35.84|139.8|212
Mzuzu|MW|-11.47|34.02|9
Navotas|PH|14.67|120.95|188
Tiruvottiyūr|IN|13.16|80.3|181
Burnaby|CA|49.27|-122.95|145
Lubbock|US|33.58|-101.86|77
Thị Trấn Đông Triều|VN|21.08|106.51|157
Yamagata|JP|38.23|140.37|212
Tehuacán|MX|18.46|-97.4|114
Guarenas|VE|10.47|-66.62|74
Laferrere|AR|-34.75|-58.58|55
Montpellier|FR|43.61|3.88|268
Jimeta|NG|9.28|12.46|29
Częstochowa|PL|50.8|19.12|289
Gāndhīdhām|IN|23.08|70.13|181
Beibei|CN|29.83|106.44|205
Insein|MM|16.89|96.1|218
City of Westminster|GB|51.5|-0.14|259
Gilbert|US|33.35|-111.79|124
Chemnitz|DE|50.84|12.93|240
Paraná|AR|-31.73|-60.53|57
San Miguel|SV|13.48|-88.18|87
Shijie|CN|23.1|113.79|205
Chitato|AO|-7.3|20.73|32
Orsk|RU|51.23|58.49|219
Beykoz|TR|41.14|29.09|252
Vanderbijlpark|ZA|-26.71|27.84|23
Coro|VE|11.41|-69.68|74
Americana|BR|-22.74|-47.33|135
Hami|CN|42.83|93.51|205
Gaborone|BW|-24.65|25.91|21
Al ‘Āshir min Ramaḑān|EG|30.3|31.75|12
Mau|IN|25.94|83.56|181
Puerto Montt|CL|-41.47|-72.94|133
Northampton|GB|52.25|-0.88|259
Juliaca|PE|-15.5|-70.13|103
Fuji|JP|35.17|138.68|212
Gyeongju|KR|35.84|129.21|204
Águas Lindas de Goiás|BR|-15.76|-48.28|135
Sinfra|CI|6.62|-5.91|0
Kaliakair|BD|24.07|90.22|165
Syktyvkar|RU|61.66|50.82|266
Gorgān|IR|36.84|54.44|210
Nizhnevartovsk|RU|60.93|76.55|219
Shahkot|PK|31.57|73.49|179
Groningen|NL|53.22|6.57|235
Biratnagar|NP|26.46|87.27|180
Braunschweig|DE|52.27|10.53|240
Valera|VE|9.32|-70.6|74
Sīkar|IN|27.61|75.14|181
Bago|MM|17.34|96.48|218
Magdeburg|DE|52.13|11.63|240
Baruta|VE|10.43|-66.88|74
Magé|BR|-22.65|-43.04|135
Trabzon|TR|41.01|39.73|252
Tri-Cities|US|46.25|-119.2|104
Jessore|BD|23.17|89.21|165
Manisa|TR|38.61|27.43|252
Arapiraca|BR|-9.75|-36.66|106
Rivne|UA|50.62|26.24|256
Padangsidempuan|ID|1.38|99.27|174
Probolinggo|ID|-7.75|113.22|174
Sabzevar|IR|36.21|57.68|210
Musaffah|AE|24.36|54.48|167
Sasebo|JP|33.17|129.73|212
Angarsk|RU|52.56|103.91|173
Ramagundam|IN|18.75|79.47|181
Hāpur|IN|28.73|77.78|181
Chigasaki|JP|35.34|139.4|212
Toli-Toli|ID|1.04|120.82|187
Chōfu|JP|35.66|139.55|212
Berbera|SO|10.44|45.01|39
Jiyuan|CN|35.09|112.59|205
Yamato|JP|35.47|139.45|212
Man|CI|7.41|-7.55|0
Bahawalnagar|PK|30|73.25|179
Bahawalnagar|PK|30.55|73.39|179
Novorossiysk|RU|44.73|37.76|266
Tsukuba|JP|36.08|140.12|212
Arica|CL|-18.48|-70.3|133
Peñalolén|CL|-33.47|-70.53|133
Rio Verde|BR|-17.8|-50.93|135
Laohekou|CN|32.39|111.67|205
Hải Dương|VN|20.94|106.33|157
Winston-Salem|US|36.1|-80.24|120
Farrukhābād|IN|27.39|79.58|181
Matsumoto|JP|36.23|137.97|212
Alappuzha|IN|9.49|76.33|181
Itapevi|BR|-23.55|-46.93|135
Katihar|IN|25.54|87.57|181
Buenaventura|CO|3.88|-77.03|70
Ciudad Ojeda|VE|10.2|-71.31|74
Gucun|CN|31.35|121.39|205
Glendale|US|33.54|-112.19|124
Xiulin|CN|29.72|112.4|205
Navegantes|AO|-12.59|13.39|32
Itaboraí|BR|-22.74|-42.86|135
Klang|MY|3.04|101.44|183
Golestān|IR|35.52|51.18|210
Khimki|RU|55.9|37.43|266
Horlivka|UA|48.3|38.02|256
Nacala|MZ|-14.56|40.69|36
Xiantao|CN|30.37|113.44|205
Nalchik|RU|43.5|43.62|266
Hachinohe|JP|40.5|141.5|212
Sete Lagoas|BR|-19.47|-44.25|135
Osan|KR|37.15|127.07|204
Lille|FR|50.63|3.06|268
Neyagawa|JP|34.77|135.63|212
Ormoc|PH|11.01|124.61|188
Cabo Frio|BR|-22.89|-42.03|135
Magdalena Contreras|MX|19.33|-99.21|114
Nāgarpur|BD|24.06|89.88|165
Kasulu|TZ|-4.58|30.1|16
Ngaoundéré|CM|7.33|13.58|18
Ivano-Frankivsk|UA|48.92|24.71|256
Balıkesir|TR|39.65|27.89|252
Temuco|CL|-38.74|-72.6|133
Norfolk|US|36.85|-76.29|120
Krefeld|DE|51.34|6.55|240
Halle (Saale)|DE|51.48|11.98|240
Sri Ganganagar|IN|29.92|73.87|181
Marília|BR|-22.21|-49.95|135
Amarapura|MM|21.91|96.05|218
Kilamba|AO|-8.85|13.28|32
Āmol|IR|36.47|52.35|210
Freiburg|DE|48|7.85|240
Batangas|PH|13.76|121.06|188
Al Jubayl|SA|27.02|49.62|201
Tŏkch’ŏn|KP|39.75|126.26|197
Oldham|GB|53.54|-2.12|259
Pathein|MM|16.78|94.73|218
Hialeah|US|25.86|-80.28|120
Kunri|PK|25.18|69.57|179
Sylhet|BD|24.9|91.87|165
Paarl|ZA|-33.73|18.98|23
Garland|US|32.91|-96.64|77
Podgorica|ME|42.44|19.26|269
Scottsdale|US|33.51|-111.9|124
Hortolândia|BR|-22.86|-47.22|135
Irving|US|32.81|-96.95|77
Centurion|ZA|-25.86|28.19|23
Qingzhou|CN|36.7|118.48|205
Pākdasht|IR|35.48|51.68|210
Kajang|MY|2.99|101.79|183
Eindhoven|NL|51.44|5.48|235
Boise|US|43.61|-116.2|71
Batumi|GE|41.64|41.63|209
Rewa|IN|24.53|81.29|181
Sahiwal|PK|31.97|72.33|179
Yakutsk|RU|62.03|129.72|217
Bole|CN|44.89|82.07|205
Muzaffargarh|PK|30.07|71.19|179
Chesapeake|US|36.82|-76.27|120
Uluberiya|IN|22.48|88.1|181
Ipatinga|BR|-19.47|-42.54|135
Dali|CN|25.58|100.21|205
Najafābād|IR|32.63|51.37|210
Thành Phố Bà Rịa|VN|10.5|107.17|171
Georgetown|GY|6.8|-58.16|94
Xiangxiang|CN|27.73|112.53|205
Kismayo|SO|-0.36|42.55|39
North Las Vegas|US|36.2|-115.12|104
Elche|ES|38.26|-0.7|261
Presidente Prudente|BR|-22.13|-51.39|135
Sivakasi|IN|9.45|77.8|181
Kindu|CD|-2.94|25.92|33
Digri|PK|25.16|69.11|179
Nizhnekamsk|RU|55.64|51.82|266
Karur|IN|10.96|78.08|181
Lubuklinggau|ID|-3.29|102.86|174
Craiova|RO|44.32|23.8|243
Rāichūr|IN|16.21|77.36|181
Pallāvaram|IN|12.97|80.15|181
Danlí|HN|14.03|-86.58|141
Yongkang|TW|23.02|120.26|207
Bo|SL|7.96|-11.74|20
Granada|ES|37.19|-3.61|261
Ooty|IN|11.41|76.7|181
Saga|JP|33.23|130.3|212
Magugpo Poblacion|PH|7.45|125.8|188
Dzerzhinsk|RU|56.24|43.46|266
Pemba|MZ|-12.97|40.52|36
Geoje|KR|34.81|128.71|204
Teluk Intan|MY|4.02|101.02|183
Singida|TZ|-4.82|34.74|16
Kigoma|TZ|-4.88|29.63|16
Colombo|BR|-25.29|-49.22|135
Fremont|US|37.55|-121.99|104
Viamão|BR|-30.08|-51.02|135
Jiayuguan|CN|39.81|98.29|205
Abadan|IR|30.34|48.3|210
Taytay|PH|14.56|121.13|188
Phổ Yên|VN|21.42|105.89|157
Neuquén|AR|-38.95|-68.06|60
Divinópolis|BR|-20.14|-44.89|135
Türkmenabat|TM|39.07|63.58|152
Sơn Tây|VN|21.14|105.51|157
Ninh Hòa|VN|12.49|109.12|171
Pasir Mas|MY|6.05|102.14|183
Purwokerto|ID|-7.42|109.23|174
José C. Paz|AR|-34.52|-58.77|55
Marka|SO|1.72|44.77|39
Pāli|IN|25.77|73.32|181
Ḩalwān|EG|29.84|31.3|12
Atani|NG|6.01|6.75|29
Mariupol|UA|47.1|37.54|256
Bnei Brak|IL|32.08|34.83|176
Huanren|CN|41.26|125.37|205
Changzheng|CN|31.24|121.37|205
Kasukabe|JP|35.98|139.75|212
Paris 15 Vaugirard|FR|48.84|2.3|268
Windsor|CA|42.3|-83.02|143
Hosūr|IN|12.74|77.83|181
Spokane|US|47.66|-117.43|104
Tripoli|LB|34.43|35.84|159
Longueuil|CA|45.52|-73.47|143
Ordu|TR|40.98|37.89|252
San Fernando de Apure|VE|7.89|-67.47|74
Croix-des-Bouquets|HT|18.58|-72.23|125
Lucena|PH|13.93|121.62|188
Yishun New Town|SG|1.43|103.83|206
Vizianagaram|IN|18.12|83.41|181
Ashdod|IL|31.79|34.65|176
Jinchang|CN|38.5|102.19|205
Phan Thiết|VN|10.93|108.1|171
Şabyā|SA|17.15|42.63|201
Netanya|IL|32.33|34.86|176
Ciudad Lineal|ES|40.45|-3.65|261
Meycauayan|PH|14.74|120.96|188
Bexley|GB|51.44|0.15|259
Aliayabiagba|NG|6.45|3.33|29
Nassau|BS|25.06|-77.34|119
San Lorenzo|PY|-25.34|-57.51|64
Rennes|FR|48.11|-1.67|268
Mohammedia|MA|33.69|-7.38|13
Guatire|VE|10.47|-66.54|74
Tanjung Pinang|ID|0.92|104.46|174
Baton Rouge|US|30.44|-91.19|77
Criciúma|BR|-28.68|-49.37|135
Sosnowiec|PL|50.29|19.1|289
Turkistan|KZ|43.29|68.26|149
Klerksdorp|ZA|-26.85|26.67|23
Staryy Oskol|RU|51.3|37.85|266
Ageo|JP|35.97|139.61|212
Gusau|NG|12.17|6.66|29
Kamyanske|UA|48.52|34.61|256
Radom|PL|51.4|21.15|289
Paya Terubong|MY|5.37|100.28|183
Richmond|US|37.55|-77.46|120
Chang-hua|TW|24.07|120.56|207
Changhua|TW|24.07|120.55|207
Điện Bàn|VN|15.89|108.25|171
Takarazuka|JP|34.8|135.36|212
Nzérékoré|GN|7.76|-8.82|14
Regina|CA|50.45|-104.62|130
Cà Mau|VN|9.18|105.15|171
Shrīrāmpur|IN|22.75|88.34|181
Pangkalpinang|ID|-2.13|106.11|174
Huanggang|CN|23.68|117|205
Quthbullapur|IN|17.5|78.46|181
Mubi|NG|10.27|13.27|29
Varāmīn|IR|35.32|51.65|210
Batu|ID|-7.87|112.53|174
Somerset West|ZA|-34.08|18.82|23
Luton|GB|51.88|-0.42|259
Ternopil|UA|49.55|25.59|256
Bitung|ID|1.44|125.13|187
Mymensingh|BD|24.76|90.41|165
Blagoveshchensk|RU|50.28|127.53|217
Nadiād|IN|22.69|72.86|181
Kumba|CM|4.64|9.45|18
Košice|SK|48.71|21.26|241
Kremenchuk|UA|49.06|33.4|256
Jingling|CN|30.65|113.1|205
Nāgercoil|IN|8.18|77.43|181
Sucre|BO|-19.03|-65.26|102
Mutare|ZW|-18.97|32.67|22
Ōta|JP|36.3|139.37|212
Puerto Vallarta|MX|20.62|-105.23|114
Minamirinkan|JP|35.5|139.44|212
Cork|IE|51.9|-8.47|247
Atsugi|JP|35.44|139.37|212
Heihe|CN|50.24|127.49|205
Mango|IN|22.83|86.22|181
Sinop|BR|-11.86|-55.5|81
Paramaribo|SR|5.87|-55.17|123
Klungkung|ID|-8.53|115.4|187
Narayanganj|BD|23.61|90.5|165
NIA Valencia|PH|7.91|125.09|188
Tongchuanshi|CN|35.07|109.08|205
Concepción|CL|-36.83|-73.05|133
Ramadi|IQ|33.42|43.31|154
Paradise|US|36.1|-115.15|104
Tacoma|US|47.25|-122.44|104
Mainz|DE|49.98|8.28|240
Velikiy Novgorod|RU|58.52|31.27|266
Sungai Buloh|MY|3.21|101.56|183
Puerto Princesa|PH|9.74|118.74|188
Palhoça|BR|-27.65|-48.67|135
Xintai|CN|35.9|117.75|205
El Tigre|VE|8.89|-64.25|74
Haeju|KP|38.04|125.71|197
Formosa|AR|-26.18|-58.17|57
Ikire|NG|7.37|4.19|29
Jiexiu|CN|37.02|111.91|205
La Ceiba|HN|15.76|-86.78|141
Tilburg|NL|51.56|5.09|235
Ba Dinh|VN|21.04|105.84|157
Murwāra|IN|23.84|80.39|181
Moshi|TZ|-3.35|37.33|16
Kanchipuram|IN|12.84|79.7|181
Sousse|TN|35.83|10.64|49
Tuluá|CO|4.08|-76.2|70
Soyo|AO|-6.13|12.37|32
Sóc Trăng|VN|9.6|105.97|171
Kankan|GN|10.39|-9.31|14
Shakhty|RU|47.72|40.22|266
Mbarara|UG|-0.6|30.65|25
Luziânia|BR|-16.25|-47.95|135
Olongapo|PH|14.83|120.28|188
Ibarra|EC|0.35|-78.12|93
Banja Luka|BA|44.78|17.21|275
Neyshābūr|IR|36.21|58.8|210
Sāveh|IR|35.02|50.36|210
Wuxue|CN|29.85|115.55|205
Chí Linh|VN|21.07|106.32|171
Campeche|MX|19.84|-90.52|113
Quận Ba|VN|10.77|106.69|171
Singrauli|IN|24.2|82.68|181
Mirzāpur|IN|25.14|82.57|181
Oviedo|ES|43.36|-5.84|261
Bandar Seri Alam|MY|1.5|103.88|183
Sorong|ID|-0.88|131.26|175
Messina|IT|38.19|15.55|272
Dehiwala-Mount Lavinia|LK|6.84|79.87|163
Kropyvnytskyi|UA|48.51|32.27|256
Kharagpur|IN|22.34|87.33|181
Kabinda|CD|-6.14|24.48|33
Jacobabad|PK|28.28|68.44|179
Tunduma|TZ|-9.3|32.77|16
Binangonan|PH|14.46|121.19|188
Oberhausen|DE|51.48|6.86|240
Chon Buri|TH|13.36|100.98|157
Santa Luzia|BR|-19.77|-43.85|135
Prokop’yevsk|RU|53.92|86.72|191
Samambaia|BR|-15.88|-48.1|135
Erfurt|DE|50.98|11.04|240
Esmeraldas|EC|0.96|-79.65|93
Terrassa|ES|41.57|2.02|261
Barking|GB|51.53|0.08|259
Wuhai|CN|39.68|106.82|205
Valparaíso de Goiás|BR|-16.07|-47.98|135
Khuzdar|PK|27.81|66.61|179
Koutiala|ML|12.39|-5.47|5
Eluru|IN|16.71|81.1|181
San Pedro de Macorís|DO|18.45|-69.31|134
Galaţi|RO|45.44|28.05|243
Badalona|ES|41.45|2.25|261
Mokotów|PL|52.19|21.03|289
Taiping|MY|4.85|100.73|183
Yintai|CN|35.12|109.1|205
Yamuna Nagar|IN|30.13|77.28|181
Cabo de Santo Agostinho|BR|-8.29|-35.03|129
Buenavista|MX|19.61|-99.17|114
Gilgit|PK|35.92|74.31|179
Rybinsk|RU|58.05|38.84|266
Santa Rosa|PH|14.31|121.11|188
Sobral|BR|-3.69|-40.35|88
Trondheim|NO|63.43|10.4|267
Raurkela Industrial Township|IN|22.2|84.86|181
Porlamar|VE|10.96|-63.87|74
San Bernardino|US|34.11|-117.29|104
Ciudad Acuña|MX|29.32|-100.95|111
Oulu|FI|65.01|25.47|250
Bidar|IN|17.91|77.52|181
Lutsk|UA|50.76|25.35|256
La Ceiba|HN|15.77|-86.83|141
San Cristóbal de las Casas|MX|16.73|-92.64|113
Zelenograd|RU|55.98|37.18|266
Archway|GB|51.57|-0.13|259
Wangsa Maju|MY|3.2|101.74|183
Salt Lake City|US|40.76|-111.89|83
Biysk|RU|52.53|85.2|158
Novi Sad|RS|45.25|19.84|239
Jinzhou|CN|39.1|121.72|205
Jiutepec|MX|18.88|-99.18|114
Longgang|CN|22.72|114.26|205
Monclova|MX|26.91|-101.42|116
Tân An|VN|10.54|106.41|171
Ma On Shan|HK|22.41|114.24|172
Commonwealth|PH|14.7|121.08|188
Huntsville|US|34.73|-86.59|77
Ziguinchor|SN|12.57|-16.27|15
Passo Fundo|BR|-28.26|-52.41|135
Kŭlob|TJ|37.91|69.78|168
Citeureup|ID|-6.49|106.88|174
Sa Dec|VN|10.29|105.76|171
Kure|JP|34.23|132.57|212
Shagamu|NG|6.85|3.65|29
Linz|AT|48.31|14.29|286
Khouribga|MA|32.88|-6.91|13
Yingtan|CN|28.23|117|205
Des Moines|US|41.6|-93.61|77
Çiğli|TR|38.5|27.07|252
Marcory|CI|5.31|-3.99|0
Gojra|PK|31.15|72.68|179
Cartagena|ES|37.6|-0.98|261
Quevedo|EC|-1.03|-79.46|93
Oakville|CA|43.45|-79.68|143
Pasuruan|ID|-7.65|112.91|174
Naz̧arābād|IR|35.95|50.61|210
Munger|IN|25.37|86.47|181
Xilin Hot|CN|43.97|116.03|205
Jerez de la Frontera|ES|36.69|-6.14|261
El Jadida|MA|33.26|-8.51|13
Zitong|CN|30.18|105.83|205
Loa Janan|ID|-0.58|117.1|187
Târgu Mureş|RO|46.54|24.56|243
Fontana|US|34.09|-117.44|104
Rancagua|CL|-34.17|-70.74|133
Zhubei|TW|24.84|121.01|207
Mallawī|EG|27.73|30.84|12
Cape Coast|GH|5.11|-1.25|1
Bukit Mertajam|MY|5.36|100.47|183
Lipa City|PH|13.94|121.16|188
Lanús|AR|-34.71|-58.39|55
Lübeck|DE|53.87|10.69|240
Chāndpur|BD|23.23|90.65|165
Luojiang|CN|31.3|104.5|205
Sepang|MY|2.69|101.75|183
Cobán|GT|15.47|-90.37|92
Maricá|BR|-22.92|-42.82|135
Cao Lãnh|VN|10.46|105.63|171
Isesaki|JP|36.32|139.2|212
Sabadell|ES|41.54|2.11|261
Nandyāl|IN|15.48|78.48|181
Santa Cruz de Tenerife|ES|28.47|-16.25|222
Panchkula|IN|30.69|76.85|181
Modesto|US|37.64|-121|104
Panabo|PH|7.31|125.68|188
Lijiang|CN|26.87|100.22|205
Konibodom|TJ|40.29|70.43|168
Hailar|CN|49.2|119.7|205
Kabankalan|PH|9.98|122.81|188
Burhānpur|IN|21.31|76.23|181
Abha|SA|18.22|42.51|201
Ternate|ID|0.79|127.38|175
Burgas|BG|42.51|27.47|279
Pskov|RU|57.82|28.33|266
Morvi|IN|22.82|70.84|181
Daliang|CN|22.84|113.25|205
Quilicura|CL|-33.37|-70.71|133
Beni Mellal|MA|32.34|-6.35|13
Ashuganj City|BD|24.04|91.01|165
Sidi Bel Abbes|DZ|35.19|-0.63|3
Arroyo Naranjo|CU|23.04|-82.38|96
Kostanay|KZ|53.21|63.62|199
Richmond|CA|49.17|-123.14|145
Rochester|US|43.15|-77.62|120
Banjar|ID|-7.2|107.43|174
Novi Beograd|RS|44.81|20.42|239
Kanggye|KP|40.97|126.59|197
Chungju|KR|36.98|127.93|204
Anand|IN|22.55|72.96|181
São Leopoldo|BR|-29.76|-51.15|135
Bade|TW|24.93|121.28|207
Oruro|BO|-17.97|-67.09|102
Bachuan|CN|29.85|106.05|205
La Romana|DO|18.42|-68.97|134
Araçatuba|BR|-21.21|-50.43|135
Shashamane|ET|7.2|38.6|2
Hangu|CN|39.25|117.79|205
Ongole|IN|15.5|80.04|181
Pamplona|ES|42.82|-1.64|261
Gangneung|KR|37.75|128.87|204
Portsmouth|GB|50.8|-1.09|259
Gandajika|CD|-6.75|23.95|33
Gunan|CN|29.02|106.65|205
Phan Rang-Tháp Chàm|VN|11.56|108.99|171
Ciputat|ID|-6.24|106.7|174
Arlington|US|38.88|-77.1|120
Bishoftu|ET|8.75|38.98|2
Nishi-Tokyo-shi|JP|35.73|139.54|212
Changam-ch’on|KP|40.61|128.78|197
Bila Tserkva|UA|49.8|30.12|256
Oxnard|US|34.2|-119.18|104
Ciampea|ID|-6.55|106.7|174
Hurghada|EG|27.26|33.81|12
Móstoles|ES|40.32|-3.86|261
Columbus|US|32.46|-84.99|120
Dosquebradas|CO|4.84|-75.67|70
Toledo|PH|10.38|123.64|188
Turku|FI|60.45|22.27|250
Worcester|US|42.26|-71.8|120
Pagadian|PH|7.83|123.44|188
San Felipe|VE|10.34|-68.74|74
Dinajpur|BD|25.63|88.64|165
Hosapete|IN|15.27|76.39|181
Việt Yên|VN|21.27|106.13|171
Ifakara|TZ|-8.13|36.68|16
Sumbe|AO|-11.21|13.84|32
Ségou|ML|13.44|-6.26|5
Kon Tum|VN|14.35|108.01|171
Latacunga|EC|-0.93|-78.62|93
Nāngloi Jāt|IN|28.68|77.07|181
Kishiwada|JP|34.47|135.37|212
Yunjinghong|CN|22.01|100.8|205
Mdantsane|ZA|-32.93|27.78|23
Bobruysk|BY|53.15|29.21|264
Gorontalo|ID|0.54|123.06|187
Qā’em Shahr|IR|36.47|52.87|210
Shikarpur|PK|27.96|68.64|179
Gongheyong|CN|22.76|113.79|205
Dhangaḍhi̇̄|NP|28.7|80.59|180
Nanchuan|CN|29.15|107.1|205
Córdoba|MX|18.88|-96.93|114
Bishan|CN|29.59|106.22|205
Biskra|DZ|34.85|5.73|3
Xizhi|TW|25.07|121.66|207
Yanghang|CN|31.37|121.44|205
Gaoping|CN|30.78|106.1|205
Trieste|IT|45.65|13.78|272
Mpanda|TZ|-6.34|31.07|16
Moreno Valley|US|33.94|-117.23|104
Secunderabad|IN|17.5|78.54|181
Punggol|SG|1.41|103.91|206
Sodo|ET|6.86|37.76|2
Nossa Senhora do Socorro|BR|-10.86|-37.13|106
Zliten|LY|32.47|14.57|48
Padua|IT|45.41|11.89|272
Karnaphuli|BD|22.69|92.23|165
Las Tunas|CU|20.96|-76.95|96
Matsue|JP|35.48|133.05|212
Bayamón|PR|18.4|-66.16|128
Gimpo-si|KR|37.62|126.71|204
Lauro de Freitas|BR|-12.89|-38.33|65
Deoghar|IN|24.49|86.7|181
Fianarantsoa|MG|-21.45|47.09|292
Atsiaman|GH|5.7|-0.33|1
Bandundu Province|CD|-3.32|17.38|28
Osmaniye|TR|37.07|36.25|252
Bābol|IR|36.55|52.68|210
Cabo San Lucas|MX|22.89|-109.91|112
Little Rock|US|34.75|-92.29|77
Çorlu|TR|41.16|27.8|252
Madiun|ID|-7.63|111.52|174
Iringa|TZ|-7.77|35.7|16
Debrecen|HU|47.53|21.62|244
Chāpra|IN|25.78|84.75|181
Motijheel|BD|23.73|90.42|165
Barishal|BD|22.7|90.37|165
Richmond Hill|CA|43.87|-79.44|143
Fayetteville|US|35.05|-78.88|120
Al Khums|LY|32.65|14.26|48
Huntington Beach|US|33.66|-118|104
Koronadal|PH|6.5|124.85|188
Geneva|CH|46.2|6.15|291
Tallahassee|US|30.44|-84.28|120
Swindon|GB|51.56|-1.78|259
Njeru|UG|0.44|33.18|25
Rengasdengklok|ID|-6.16|107.3|174
Rio Claro|BR|-22.41|-47.56|135
Cajamarca|PE|-7.16|-78.5|103
Townsville|AU|-19.27|146.81|230
Thanh Khê|VN|16.07|108.19|171
La Pintana|CL|-33.58|-70.63|133
Daşoguz|TM|41.84|59.97|152
Yonkers|US|40.93|-73.9|120
Nawābganj|BD|24.59|88.27|165
Glendale|US|34.14|-118.26|104
Dadu|PK|26.73|67.78|179
Arba Minch|ET|6.03|37.55|2
Petropavl|KZ|54.87|69.15|149
Lhokseumawe|ID|5.18|97.15|174
Cypress|US|29.97|-95.7|77
Khandwa|IN|21.82|76.35|181
Aurora|US|41.76|-88.32|77
Puri|IN|19.8|85.82|181
Morena|IN|26.5|78|181
Nicosia|CY|35.17|33.35|190
Brescia|IT|45.54|10.21|272
Nasimshahr|IR|35.57|51.16|210
Ugep|NG|5.81|8.08|29
Kamina|CD|-8.74|25|33
Yanbu|SA|24.09|38.06|201
Nagareyama|JP|35.86|139.9|212
Charleroi|BE|50.41|4.44|242
Lạng Sơn|VN|21.85|106.76|157
Talhar|PK|24.88|68.81|179
São José|BR|-28.21|-49.16|135
Nyingchi|CN|29.65|94.36|205
Yuen Long San Hui|HK|22.43|114.03|172
Yuen Long|HK|22.45|114.03|172
Sumedang|ID|-6.86|107.92|174
Gyānpur|IN|25.33|82.47|181
Az Zāwīyah|LY|32.76|12.73|48
Salé Al Jadida|MA|34|-6.74|13
Bandar Utama|MY|3.15|101.61|183
Bukit Jalil|MY|3.05|101.68|183
Chakwama|NG|11.56|9.66|29
Qadirpur Ran|PK|30.29|71.67|179
Dajal|PK|29.56|70.38|179
El Dibir|SO|11.77|51.22|39
Beiliu|CN|22.71|110.35|205
Sirjan|IR|29.45|55.68|210
Iquique|CL|-20.21|-70.15|133
Thuận Thanh|VN|21.05|106.08|157
Balakovo|RU|52.03|47.8|276
Armavir|RU|45|41.11|266
Jaraguá do Sul|BR|-26.49|-49.07|135
Yachiyo|JP|35.74|140.12|212
Saidpur|BD|25.78|88.89|165
Quận Bốn|VN|10.77|106.71|171
Arīsh|EG|31.13|33.8|12
Rawang|MY|3.32|101.58|183
Dudley|GB|52.5|-2.08|259
Mushin|NG|6.53|3.35|29
Yuzhno-Sakhalinsk|RU|46.95|142.74|202
Hagen|DE|51.36|7.47|240
Salatiga|ID|-7.33|110.49|174
Rio Grande|BR|-32.03|-52.1|135
Guacara|VE|10.23|-67.88|74
Khūy|IR|38.55|44.95|210
Gliwice|PL|50.3|18.68|289
Changji|CN|44.01|87.3|205
Kodaira|JP|35.73|139.49|212
Plano Piloto|BR|-15.79|-47.88|135
Amarillo|US|35.22|-101.83|77
Bulandshahr|IN|28.4|77.86|181
Lusail|QA|25.42|51.51|198
Aberdeen|GB|57.14|-2.1|259
Taranto|IT|40.46|17.25|272
Capiatá|PY|-25.36|-57.45|64
Zango|AO|-9.01|13.38|32
Duyun|CN|26.27|107.52|205
Naivasha|KE|-0.71|36.43|41
Kaiyuan|CN|23.7|103.3|205
Cachoeiro de Itapemirim|BR|-20.85|-41.11|135
Rzeszów|PL|50.04|22|289
Lengshuijiang|CN|27.69|111.43|205
Rostock|DE|54.09|12.14|240
Parma|IT|44.8|10.33|272
Sibu|MY|2.3|111.82|184
Arnavutköy|TR|41.18|28.74|252
Itami|JP|34.78|135.4|212
Mentougou|CN|39.94|116.09|205
Bhind|IN|26.57|78.79|181
Akron|US|41.08|-81.52|120
Talca|CL|-35.42|-71.65|133
Kassel|DE|51.32|9.5|240
Ciudad Madero|MX|22.25|-97.84|116
Sawangan|ID|-6.4|106.77|174
Gemena|CD|3.26|19.77|28
Bhālswa Jahangirpur|IN|28.74|77.17|181
Lushui|CN|25.82|98.86|205
Bīrjand|IR|32.87|59.22|210
Toruń|PL|53.01|18.6|289
Almería|ES|36.84|-2.46|261
Jijiang|CN|29.29|106.25|205
Ahmadpur East|PK|29.14|71.26|179
Huánuco|PE|-9.93|-76.24|103
Higashihiroshima|JP|34.41|132.74|212
İzmit|TR|40.76|29.93|252
Reims|FR|49.27|4.03|268
Hanfeng|CN|31.17|108.4|205
Vancouver|US|45.64|-122.66|104
Birmingham|US|33.52|-86.8|77
Itabuna|BR|-14.79|-39.28|65
Laayoune|EH|27.14|-13.19|19
Khammam|IN|17.25|80.14|181
Middelburg|ZA|-25.78|29.46|23
Icheon-si|KR|37.28|127.44|204
Khirdalan|AZ|40.45|49.76|156
Phra Pradaeng|TH|13.66|100.53|157
Moundou|TD|8.57|16.08|42
Sambhal|IN|28.58|78.57|181
Bhiwāni|IN|28.79|76.14|181
Engels|RU|51.48|46.11|276
Ciudad Lázaro Cárdenas|MX|17.96|-102.2|114
Mocuba|MZ|-16.84|36.99|36
Hetauda|NP|27.43|85.03|180
Durrës|AL|41.32|19.45|282
Fengcheng|CN|40.45|124.07|205
Suzuka|JP|34.88|136.58|212
Hub|PK|25.03|66.89|179
La Plata|AR|-34.92|-57.95|55
Janakpur|NP|26.73|85.93|180
Panvel|IN|18.99|73.11|181
Peicheng|CN|34.74|116.92|205
Maharagama|LK|6.85|79.93|163
Montgomery|US|32.37|-86.3|77
Liège|BE|50.63|5.57|242
Kumagaya|JP|36.13|139.39|212
Guri-si|KR|37.6|127.14|204
Ambāla|IN|30.36|76.8|181
Grand Rapids|US|42.96|-85.67|84
Prato|IT|43.88|11.1|272
Kumarapalayam|IN|11.44|77.71|181
Butwāl|NP|27.69|83.45|180
Dhirkot|PK|34.04|73.58|179
Kayes|ML|14.45|-11.44|5
Bontang|ID|0.13|117.49|187
Kafr ash Shaykh|EG|31.11|30.94|12
Tébessa|DZ|35.4|8.12|3
Kuala Kubu Baharu|MY|3.56|101.66|183
Karuri|KE|-1.18|36.76|41
Karuri|KE|-0.7|37.18|41
Manéah|GN|9.73|-13.42|14
Severodvinsk|RU|64.56|39.83|266
Matuga|KE|-4.17|39.57|41
Düzce|TR|40.84|31.16|252
Nnewi|NG|6.02|6.92|29
Yamaguchi|JP|34.18|131.47|212
Alcalá de Henares|ES|40.48|-3.36|261
Başakşehir|TR|41.11|28.79|252
Ezhou|CN|30.4|114.83|205
Zhengding|CN|38.15|114.57|205
Būkān|IR|36.52|46.21|210
Braga|PT|41.55|-8.42|257
Garhi Khairo|PK|28.06|67.98|179
Luanshya|ZM|-13.14|28.42|34
Padalarang|ID|-6.84|107.47|174
Bang Khae|TH|13.69|100.41|157
Bago City|PH|10.53|122.83|188
Yongchuan|CN|29.35|105.89|205
Uji|JP|34.89|135.8|212
Machilīpatnam|IN|16.19|81.14|181
Hepu|CN|21.66|109.2|205
Aihui|CN|49.98|127.48|205
Hyesan|KP|41.4|128.18|197
Bayamo|CU|20.37|-76.64|96
Kielce|PL|50.87|20.63|289
Pār Naogaon|BD|24.8|88.95|165
Fuding|CN|27.33|120.21|205
Castanhal|BR|-1.29|-47.93|67
Zabrze|PL|50.32|18.79|289
Hamilton|NZ|-37.78|175.28|303
Bojnūrd|IR|37.47|57.33|210
Surulere|NG|6.5|3.36|29
Humen|CN|22.82|113.67|205
H̱olon|IL|32.01|34.78|176
Benfica|AO|-8.94|13.16|32
Hat Yai|TH|7.01|100.48|157
Haicheng|CN|40.85|122.75|205
Curug|ID|-6.27|106.56|174
Barrancabermeja|CO|7.07|-73.85|70
Zlatoust|RU|55.17|59.65|219
Mukono|UG|0.35|32.76|25
Angren|UZ|41.02|70.14|208
Ciudad del Carmen|MX|18.65|-91.83|113
Khairpur Mir’s|PK|27.53|68.76|179
Khujand|TJ|40.28|69.62|168
Peoria|US|33.58|-112.24|124
Ashaiman|GH|5.7|-0.03|1
Tanjungbalai|ID|2.97|99.8|174
Providence|US|41.82|-71.41|120
Mahesāna|IN|23.6|72.38|181
Knoxville|US|35.96|-83.92|120
Rangel|AO|-8.83|13.26|32
Fuenlabrada|ES|40.28|-3.79|261
Hino|JP|35.67|139.4|212
Jhelum|PK|32.93|73.73|179
Mahbūbnagar|IN|16.74|77.99|181
Beipiao|CN|41.79|120.78|205
Pak Kret|TH|13.91|100.5|157
Cẩm Phả|VN|21.01|107.27|157
Al Fallūjah|IQ|33.35|43.79|154
Jinshanlu|CN|47.85|88.13|205
Ise-Ekiti|NG|7.46|5.42|29
Nova Friburgo|BR|-22.28|-42.53|135
Guarapuava|BR|-25.39|-51.47|135
Kofu|JP|35.67|138.57|212
Numazu|JP|35.1|138.87|212
Santa Bárbara d'Oeste|BR|-22.75|-47.41|135
Jōetsu|JP|37.15|138.24|212
Planaltina|BR|-15.62|-47.65|135
Sunrise Manor|US|36.21|-115.07|104
Sambalpur|IN|21.47|83.98|181
Syzran|RU|53.16|48.47|273
Danshui|TW|25.17|121.44|207
Bytom|PL|50.35|18.93|289
Mwene-Ditu|CD|-7.01|23.45|33
Ilhéus|BR|-14.8|-39.03|65
Panalanoy|PH|11.25|125.01|188
Guixi|CN|30.33|107.35|205
Odawara|JP|35.26|139.16|212
Labuan Bajo|ID|-8.5|119.89|187
Anjō|JP|34.96|137.08|212
George|ZA|-33.96|22.46|23
Tottori-shi|JP|35.5|134.23|212
Leganés|ES|40.33|-3.76|261
Acarigua|VE|9.55|-69.2|74
Hosa’ina|ET|7.55|37.85|2
Sai Mai|TH|13.92|100.65|157
Yawnghwe|MM|20.66|96.93|218
Mabalacat City|PH|15.22|120.57|188
Riohacha|CO|11.54|-72.91|70
Laizhou|CN|37.18|119.94|205
Pilsen|CZ|49.75|13.38|270
Grand Prairie|US|32.75|-97|77
Sorsogon|PH|12.97|123.99|188
Ait Melloul|MA|30.34|-9.5|13
Sutton|GB|51.35|-0.2|259
Shreveport|US|32.53|-93.75|77
Choa Chu Kang New Town|SG|1.38|103.75|206
Getafe|ES|40.31|-3.73|261
Quận Năm|VN|10.76|106.67|171
Bhusawal|IN|21.04|75.79|181
Alvorada|BR|-30|-51.08|135
Chilpancingo|MX|17.55|-99.5|114
Pinar del Río|CU|22.42|-83.7|96
Huixing|CN|29.68|106.61|205
Kırıkkale|TR|39.85|33.51|252
Burlington|CA|43.39|-79.84|143
Pābna|BD|24.01|89.24|165
Brownsville|US|25.9|-97.5|77
Changyuan|CN|29.4|105.59|205
Cienfuegos|CU|22.15|-80.45|96
Beersheba|IL|31.25|34.79|176
Dixinn|GN|9.55|-13.67|14
El Oued|DZ|33.36|6.86|3
Overland Park|US|38.98|-94.67|77
Raebareli|IN|26.23|81.23|181
Shangri-La|CN|27.83|99.71|205
Newport News|US|36.98|-76.43|120
Yangcheng|CN|30|106.26|205
Mopti|ML|14.48|-4.18|5
Khuraybat as Sūq|JO|31.88|35.92|150
Zawiya|LY|32.75|12.73|48
Zamora de Hidalgo|MX|19.98|-102.29|114
Haridwar|IN|29.95|78.16|181
Ad-Damazin|SD|11.79|34.36|26
Dunhuang|CN|40.17|94.68|205
Jing’an|CN|22.21|113.29|205
Le Havre|FR|49.49|0.11|268
Phusro|IN|23.76|86.01|181
Donostia / San Sebastián|ES|43.31|-1.97|261
Poza Rica de Hidalgo|MX|20.53|-97.46|114
Bilbeis|EG|30.42|31.56|12
Roxas City|PH|11.59|122.75|188
Paris 20 Ménilmontant|FR|48.86|2.4|268
Kütahya|TR|39.42|29.98|252
Palopo|ID|-2.99|120.2|187
Potsdam|DE|52.4|13.07|240
Modena|IT|44.65|10.93|272
Bolu|TR|40.74|31.61|252
Sopāra|IN|19.42|72.8|181
Toyokawa|JP|34.82|137.4|212
Adoni|IN|15.63|77.27|181
Izumi|JP|34.48|135.43|212
Santa Anita - Los Ficus|PE|-12.05|-76.97|103
Paltan|BD|23.74|90.41|165
Al Qāmishlī|SY|37.05|41.23|164
Abakan|RU|53.72|91.43|182
Pemalang|ID|-6.89|109.38|174
Breda|NL|51.59|4.78|235
Langsa|ID|4.47|97.97|174
Vĩnh Châu|VN|9.32|105.98|171
Baishan|CN|41.94|126.42|205
Sūjāngarh|IN|27.7|74.47|181
Linhares|BR|-19.39|-40.07|135
Castelló de la Plana|ES|39.99|-0.05|261
Tachikawa|JP|35.71|139.42|212
Cergy-Pontoise|FR|49.04|2.08|268
Unaizah|SA|26.1|44|201
Mobile|US|30.69|-88.04|77
St Helens|GB|53.45|-2.73|259
Fort Lauderdale|US|26.12|-80.14|120
Lembang|ID|-6.81|107.62|174
Paris 18 Buttes-Montmartre|FR|48.89|2.34|268
Oradea|RO|47.05|21.92|243
Araguaína|BR|-7.19|-48.21|54
Saarbrücken|DE|49.23|7.01|240
Bunda|TZ|-2.02|33.87|16
Skikda|DZ|36.88|6.91|3
Tirmiz|UZ|37.22|67.28|203
Singosari|ID|-7.89|112.67|174
Porto Seguro|BR|-16.45|-39.06|65
Cúa|VE|10.16|-66.88|74
Sirsa|IN|29.53|75.03|181
Kamensk-Ural’skiy|RU|56.41|61.93|219
Reggio Calabria|IT|38.11|15.66|272
Dinapur Nizamat|IN|25.64|85.05|181
Santa Clarita|US|34.39|-118.54|104
Carletonville|ZA|-26.36|27.4|23
Dubréka|GN|9.79|-13.52|14
Metro|ID|-5.11|105.31|174
Banhā|EG|30.46|31.18|12
Bahraigh|IN|27.57|81.59|181
Ash Shaţrah|IQ|31.41|46.17|154
Tsing Yi Town|HK|22.35|114.1|172
Monywa|MM|22.11|95.14|218
Dessalines|HT|19.26|-72.52|125
Mwala|KE|-1.35|37.45|41
Kāraikkudi|IN|10.07|78.77|181
Araure|VE|9.58|-69.24|74
Barra Mansa|BR|-22.54|-44.17|135
Sultan Pur Majra|IN|28.69|77.08|181
Zhenping|CN|33.03|112.23|205
Anda|CN|46.45|125.3|205
Paris 13 Gobelins|FR|48.83|2.36|268
Petropavlovsk-Kamchatsky|RU|53.06|158.63|178
Wādī as Sīr|JO|31.95|35.82|150
Fardīs|IR|35.76|51|210
Chattanooga|US|35.05|-85.31|120
Guna|IN|24.65|77.31|181
Odense|DK|55.4|10.39|246
Sacaba|BO|-17.4|-66.04|102
Quetzaltenango|GT|14.84|-91.52|92
Gongzhuling|CN|43.5|124.82|205
Chandannagar|IN|22.86|88.37|181
Baharampur|IN|24.1|88.25|181
Ploieşti|RO|44.95|26.02|243
Berazategui|AR|-34.77|-58.21|55
Shahuwadi|IN|16.91|73.95|181
Madanapalle|IN|13.55|78.5|181
Tangail|BD|24.25|89.92|165
Shulin|TW|24.99|121.42|207
Edirne|TR|41.68|26.56|252
Nepean|CA|45.34|-75.72|143
Pingwu County|CN|32.41|104.53|205
Kyaukpyu|MM|19.43|93.55|218
Phúc Yên|VN|21.24|105.7|157
Shivpuri|IN|25.42|77.66|181
Yangju|KR|37.83|127.06|204
Praga Południe|PL|52.24|21.09|289
Kasama|ZM|-10.21|31.18|34
Surendranagar|IN|22.73|71.65|181
Obuase|GH|6.2|-1.67|1
Ibirité|BR|-20.02|-44.06|135
Legaspi|PH|13.14|123.74|188
Phú Quốc|VN|10.29|104.01|171
Podolsk|RU|55.42|37.55|266
Purwakarta|ID|-6.56|107.44|174
Jizzax|UZ|40.13|67.83|203
Ferraz de Vasconcelos|BR|-23.54|-46.37|135
Ila Orangun|NG|8.02|4.9|29
Thị Trấn Đại Từ|VN|21.63|105.64|171
Neyveli|IN|11.61|79.5|181
Angra dos Reis|BR|-23.01|-44.32|135
Qianjiang|CN|30.42|112.89|205
Hamm|DE|51.68|7.82|240
Si Racha|TH|13.17|100.93|157
Tiaret|DZ|35.37|1.32|3
La Rioja|AR|-29.41|-66.86|59
Silchar|IN|24.83|92.8|181
Amadora|PT|38.75|-9.23|257
Cuautitlán|MX|19.67|-99.18|114
Ipswich|GB|52.06|1.16|259
Toliara|MG|-23.35|43.67|292
Paris 19 Buttes-Chaumont|FR|48.88|2.38|268
Saki|NG|8.67|3.39|29
Chlef|DZ|36.17|1.33|3
Fontanar|CU|23.02|-82.41|96
Seogwipo|KR|33.25|126.56|204
Concepcion|PH|15.33|120.66|188
Spring Valley|US|36.11|-115.25|104
Livingstone|ZM|-17.84|25.85|34
Potchefstroom|ZA|-26.72|27.1|23
Santa Rosa|US|38.44|-122.71|104
Sambizanga|AO|-8.79|13.28|32
Proddatūr|IN|14.75|78.55|181
Sittwe|MM|20.15|92.9|218
Dundo|AO|-7.37|20.82|32
Basel|CH|47.56|7.57|291
Meiktila|MM|20.88|95.86|218
Gulu|UG|2.77|32.3|25
Nijmegen|NL|51.84|5.85|235
Idkū|EG|31.31|30.3|12
Uppsala|SE|59.86|17.64|280
Hugli|IN|22.91|88.4|181
Hashtsāl|IN|28.63|77.06|181
Bragança Paulista|BR|-22.95|-46.54|135
Bet Shemesh|IL|31.73|34.99|176
Teresópolis|BR|-22.42|-42.98|135
San Luis Río Colorado|MX|32.46|-114.77|97
Santa Ana|SV|13.99|-89.56|87
Eugene|US|44.05|-123.09|104
Nador|MA|35.17|-2.93|13
Al Muharraq|BH|26.26|50.61|155
Bielsko-Biala|PL|49.82|19.05|289
Marsá Maţrūḩ|EG|31.35|27.24|12
Almere Stad|NL|52.37|5.21|235
Burgos|ES|42.34|-3.7|261
Gijang|KR|35.24|129.21|204
Lander|VE|10.18|-66.7|74
Saint-Étienne|FR|45.43|4.39|268
Amroha|IN|28.9|78.47|181
Narashino|JP|35.68|140.04|212
Béjaïa|DZ|36.76|5.08|3
Zhenzhou|CN|32.28|119.17|205
Tempe|US|33.41|-111.91|124
Xindi|CN|29.82|113.47|205
Oceanside|US|33.2|-117.38|104
Fengcheng|CN|29.83|107.06|205
Salem|US|44.94|-123.04|104
Wigan|GB|53.54|-2.64|259
Garden Grove|US|33.77|-117.94|104
Karaman|TR|37.18|33.22|252
Oshawa|CA|43.9|-78.85|143
Siverek|TR|37.76|39.32|252
Rancho Cucamonga|US|34.11|-117.59|104
Cape Coral|US|26.56|-81.95|120
Tân Châu|VN|10.8|105.24|171
Teluknaga|ID|-6.1|106.64|174
Jiutai|CN|44.15|125.83|205
Chhindwāra|IN|22.06|78.94|181
Itu|BR|-23.26|-47.3|135
Senador Canedo|BR|-16.71|-49.09|135
Khānaqīn|IQ|34.35|45.39|154
Naga|PH|13.62|123.18|188
Tomakomai|JP|42.64|141.6|212
Tambaram|IN|12.92|80.13|181
San Miguel de Allende|MX|20.92|-100.74|114
Cianjur|ID|-6.82|107.14|174
Pamulang|ID|-6.34|106.74|174
Hitachi|JP|36.6|140.65|212
Timon|BR|-5.09|-42.84|88
Bhetia|IN|22.79|86.14|181
Pathānkot|IN|32.27|75.65|181
Tando Adam|PK|25.77|68.66|179
Badlapur|IN|19.16|73.27|181
Cikupa|ID|-6.24|106.51|174
Puerto Cabello|VE|10.47|-68.01|74
Sakura|JP|35.72|140.23|212
Ube|JP|33.94|131.25|212
Daule|EC|-1.86|-79.98|93
Bayjī|IQ|34.93|43.49|154
Cuddalore|IN|11.76|79.77|181
Santander|ES|43.47|-3.8|261
Tlemcen|DZ|34.88|-1.31|3
Shimla|IN|31.1|77.17|181
Shāhīn Shahr|IR|32.86|51.55|210
Croydon|GB|51.38|-0.1|259
Myeik|MM|12.44|98.6|218
Khān Yūnis|PS|31.34|34.31|169
Dharān|NP|26.81|87.28|180
Mülheim|DE|51.43|6.88|240
Albacete|ES|38.99|-1.86|261
Bata|GQ|1.86|9.77|35
Kamakura|JP|35.31|139.55|212
Chicoloapan de Juárez|MX|19.42|-98.9|114
Gadag-Betageri|IN|15.42|75.62|181
Licheng|CN|23.3|113.82|205
Izumo|JP|35.37|132.77|212
São Caetano do Sul|BR|-23.62|-46.55|135
Pindamonhangaba|BR|-22.92|-45.46|135
Gadag|IN|15.43|75.63|181
Ongata Rongai|KE|-1.4|36.76|41
Tunja|CO|5.54|-73.36|70
Lages|BR|-27.82|-50.33|135
Quillacollo|BO|-17.39|-66.28|102
Alcorcón|ES|40.35|-3.82|261
Gisenyi|RW|-1.7|29.26|27
Poços de Caldas|BR|-21.79|-46.56|135
Isparta|TR|37.76|30.55|252
Warrington|GB|53.39|-2.58|259
Klaipėda|LT|55.71|21.14|287
Ramat Gan|IL|32.08|34.81|176
Walsall|GB|52.59|-1.98|259
Herne|DE|51.54|7.23|240
Mansfield|GB|53.13|-1.2|259
Reggio nell'Emilia|IT|44.7|10.63|272
Barreiras|BR|-12.15|-44.99|65
Kēng Tung|MM|21.63|99.93|218
Sioux Falls|US|43.54|-96.73|77
Prizren|XK|42.21|20.74|239
Dongling|CN|41.81|123.58|205
Ungaran|ID|-7.14|110.41|174
Urayasu|JP|35.66|139.9|212
Long Khánh|VN|10.93|107.25|171
Dagupan|PH|16.04|120.33|188
Ontario|US|34.06|-117.65|104
Watthana|TH|13.73|100.59|157
Verāval|IN|20.91|70.37|181
Navsari|IN|20.94|72.92|181
Imabari|JP|34.07|133|212
Mansa|ZM|-11.2|28.89|34
Fort Collins|US|40.59|-105.08|83
Bảo Lộc|VN|11.55|107.81|171
Kulim|MY|5.36|100.56|183
Oshodi|NG|6.56|3.34|29
Bahadurgarh|IN|28.69|76.94|181
Haldia|IN|22.06|88.11|181
Temirtau|KZ|50.05|72.95|149
Parnaíba|BR|-2.9|-41.78|88
Carolina|PR|18.38|-65.96|128
Rāiganj|IN|25.61|88.12|181
Malāyer|IR|34.3|48.82|210
Springfield|US|37.22|-93.3|77
Sunderland|GB|54.9|-1.38|259
Takaoka|JP|36.75|137.02|212
Baranovichi|BY|53.13|26.01|264
Malda|IN|25|88.15|181
Guadalupe|MX|22.75|-102.52|114
Nishio|JP|34.87|137.05|212
San Luis|AR|-33.29|-66.32|61
Ouargla|DZ|31.95|5.33|3
Olsztyn|PL|53.78|20.49|289
Kipushi|CD|-11.76|27.25|33
Yuen Long Kau Hui|HK|22.45|114.03|172
Jaunpur|IN|25.75|82.69|181
Khlong Sam Wa|TH|13.87|100.74|157
Chūō|JP|35.67|139.78|212
Mufulira|ZM|-12.55|28.24|34
Deoli|IN|28.5|77.23|181
Jaffna|LK|9.67|80.01|163
Arad|RO|46.18|21.32|243
Chetumal|MX|18.52|-88.3|73
Bharūch|IN|21.69|72.98|181
Gurúè|MZ|-15.47|36.98|36
San Miguel|AR|-34.54|-58.71|55
Hirosaki|JP|40.59|140.47|212
Chalco de Díaz Covarrubias|MX|19.26|-98.9|114
Toulon|FR|43.12|5.93|268
Hoshiārpur|IN|31.54|75.91|181
Calabozo|VE|8.92|-67.43|74
Jabālyā|PS|31.53|34.48|169
Cuauhtémoc|MX|28.41|-106.87|78
Araraquara|BR|-21.79|-48.18|135
Yopal|CO|5.34|-72.39|70
Ituzaingó|AR|-27.59|-56.69|57
Piranshahr|IR|36.7|45.14|210
Mahābād|IR|36.76|45.72|210
Florencia|CO|1.62|-75.6|70
Tây Hồ|VN|21.07|105.81|157
Moratuwa|LK|6.77|79.88|163
Angers|FR|47.47|-0.55|268
Ilford|GB|51.56|0.07|259
Hasilpur|PK|29.69|72.55|179
Rio das Ostras|BR|-22.53|-41.95|135
Pátra|GR|38.25|21.74|238
Đồng Xoài|VN|11.53|106.88|171
Jamālpur|BD|24.92|89.95|165
Kushiro|JP|42.98|144.37|212
Berezniki|RU|59.41|56.82|219
Awka|NG|6.21|7.07|29
Volgodonsk|RU|47.51|42.15|266
Oyama|JP|36.3|139.8|212
Ijero-Ekiti|NG|7.82|5.07|29
Jīnd|IN|29.32|76.32|181
Miass|RU|55.05|60.11|219
Tuguegarao|PH|17.62|121.72|188
Carúpano|VE|10.67|-63.25|74
Kumbakonam|IN|10.96|79.39|181
Plumbon|ID|-6.71|108.47|174
Darmstadt|DE|49.87|8.65|240
Mary|TM|37.59|61.83|152
Novocherkassk|RU|47.42|40.09|266
Elk Grove|US|38.41|-121.37|104
Reẖovot|IL|31.89|34.81|176
Ashkelon|IL|31.67|34.57|176
Mohali|IN|30.68|76.72|181
Sampit|ID|-2.53|112.95|196
Clarksville|US|36.53|-87.36|77
Wan Chai|HK|22.28|114.17|172
Linköping|SE|58.41|15.62|280
Iwata|JP|34.7|137.85|212
Kamalia|PK|30.73|72.65|179
Pembroke Pines|US|26|-80.22|120
Maicao|CO|11.38|-72.24|70
Obihiro|JP|42.92|143.2|212
Fatehpur|IN|25.93|80.81|181
Osnabrück|DE|52.27|8.05|240
Calama|CL|-22.46|-68.92|133
Nepalgunj|NP|28.05|81.62|180
Comitán|MX|16.24|-92.14|113
Ocumare del Tuy|VE|10.12|-66.78|74
Niiza|JP|35.82|139.56|212
Greater Sudbury|CA|46.49|-80.99|143
Khobar|SA|26.28|50.21|201
Songcheng|CN|26.88|120|205
Bang Khun Thian|TH|13.66|100.43|157
Murfreesboro|US|35.85|-86.39|77
Bushehr|IR|28.97|50.84|210
Dar Bouazza|MA|33.52|-7.82|13
Tonk|IN|26.17|75.79|181
Saqqez|IR|36.25|46.27|210
Béchar|DZ|31.62|-2.22|3
Tam Kỳ|VN|15.57|108.47|171
Gölbaşı|TR|39.79|32.81|252
Francisco Morato|BR|-23.28|-46.75|135
Bima|ID|-8.46|118.73|187
Mu-se|MM|24|97.9|218
Udupi|IN|13.33|74.75|181
Shahrud|IR|36.42|54.98|210
Banjaran|ID|-7.05|107.59|174
Thenali|IN|16.24|80.64|181
Mthatha|ZA|-31.59|28.78|23
Hengshan|CN|45.21|130.9|205
Slough|GB|51.51|-0.6|259
Bocoio|AO|-12.47|14.14|32
Port Saint Lucie|US|27.29|-80.35|120
Sītāpur|IN|27.56|80.68|181
Zenica|BA|44.2|17.9|275
Solingen|DE|51.17|7.08|240
Itapetininga|BR|-23.59|-48.05|135
Ðông Hà|VN|16.82|107.1|157
Corona|US|33.88|-117.57|104
Ḩawallī|KW|29.33|48.03|185
Musoma|TZ|-1.5|33.8|16
Inisa|NG|7.85|4.33|29
Nazran|RU|43.23|44.77|266
Ilagan|PH|17.15|121.89|188
Port-Gentil|GA|-0.72|8.78|30
Bhadrāvati|IN|13.85|75.71|181
Santana de Parnaíba|BR|-23.44|-46.92|135
Hadano|JP|35.37|139.22|212
Piraeus|GR|37.94|23.65|238
Vapi|IN|20.37|72.9|181
Bournemouth|GB|50.72|-1.88|259
Sidon|LB|33.56|35.37|159
Caxias|BR|-4.86|-43.36|88
‘Ibrī|OM|23.23|56.52|189
Jomvu|KE|-3.99|39.61|41
Garissa|KE|-0.45|39.65|41
Moga|IN|30.81|75.17|181
Peterborough|GB|52.57|-0.25|259
Piedecuesta|CO|6.99|-73.05|70
Tongzhou|CN|39.9|116.66|205
Ludwigshafen am Rhein|DE|49.48|8.45|240
Lat Krabang|TH|13.72|100.78|157
Şalālah|OM|17.02|54.09|189
Büyükçekmece|TR|41.02|28.59|252
Rāj-Nāndgaon|IN|21.1|81.03|181
Aydın|TR|37.85|27.84|252
Envigado|CO|6.18|-75.59|70
Itapecerica da Serra|BR|-23.72|-46.85|135
Al-Junaynah|SD|13.45|22.45|26
Anbu|CN|23.45|116.68|205
McKinney|US|33.2|-96.62|77
Mostaganem|DZ|35.93|0.09|3
Chirchiq|UZ|41.47|69.58|208
Bandar-e Māhshahr|IR|30.56|49.19|210
Leverkusen|DE|51.03|6.98|240
Pandi|PH|14.87|120.96|188
Capas|PH|15.33|120.59|188
Ning’er|CN|23.04|101.04|205
Haarlem|NL|52.38|4.64|235
Arnhem|NL|51.98|5.91|235
Nkongsamba|CM|4.95|9.94|18
El Vigía|VE|8.61|-71.66|74
Araucária|BR|-25.59|-49.41|135
Robertsonpet|IN|12.96|78.28|181
Kitale|KE|1.02|35.01|41
Suleja|NG|9.18|7.18|29
Pouso Alegre|BR|-22.23|-45.94|135
Taza|MA|34.21|-4.01|13
Oxford|GB|51.75|-1.26|259
Al Maţarīyah|EG|31.18|32.03|12
Kunduz|AF|36.73|68.86|177
Fengcheng|CN|34.7|116.59|205
Trảng Bàng|VN|11.03|106.36|171
Unnāo|IN|26.55|80.49|181
N'dalatando|AO|-9.3|14.91|32
Budaun|IN|28.04|79.13|181
Ōgaki|JP|35.35|136.62|212
Newport|GB|51.59|-3|259
Coquimbo|CL|-29.95|-71.34|133
Baubau|ID|-5.46|122.6|187
Đưc Trọng|VN|11.74|108.37|171
Blitar|ID|-8.1|112.17|174
Alagoinhas|BR|-12.14|-38.42|65
KwaDukuza|ZA|-29.33|31.29|23
Miyakonojō|JP|31.73|131.07|212
Madhyamgram|IN|22.69|88.45|181
Lancaster|US|34.7|-118.14|104
Rubtsovsk|RU|51.51|81.21|158
Tacheng|CN|46.75|82.96|205
Kindia|GN|10.06|-12.87|14
Tauranga|NZ|-37.69|176.17|303
Kalemie|CD|-5.95|29.19|33
Chatuchak|TH|13.83|100.56|157
San Juan de los Morros|VE|9.91|-67.35|74
Sayama|JP|35.85|139.41|212
Sullana|PE|-4.9|-80.69|103
's-Hertogenbosch|NL|51.7|5.3|235
Szeged|HU|46.25|20.15|244
Malakal|SS|9.53|31.66|24
Chittoor|IN|13.21|79.1|181
Toledo|BR|-24.71|-53.74|135
Salamanca|MX|20.57|-101.2|114
Ban Khlong Prawet|TH|13.72|100.68|157
La Gi|VN|10.66|107.77|171
Anderlecht|BE|50.84|4.31|242
Mytishchi|RU|55.91|37.73|266
Delegación Cuajimalpa de Morelos|MX|19.37|-99.29|114
Hebron|PS|31.53|35.09|170
Camaragibe|BR|-8.02|-34.98|129
Mogi Guaçu|BR|-22.37|-46.95|135
Mejicanos|SV|13.72|-89.19|87
Trà Vinh|VN|9.95|106.34|171
Parepare|ID|-4.01|119.63|187
Jāmuria|IN|23.7|87.08|181
Koudougou|BF|12.25|-2.37|45
Taunggyi|MM|20.79|97.04|218
Dhamār|YE|14.54|44.41|148
Ash Sharqāt|IQ|35.52|43.23|154
Uzhhorod|UA|48.62|22.29|256
Dijon|FR|47.31|5.01|268
Salavat|RU|53.38|55.91|219
Ede|NG|7.74|4.44|29
Sukrah|TN|36.88|10.25|49
Manzanillo|MX|19.12|-104.34|114
Jalapa|GT|14.64|-89.99|92
Paech’ŏn-ŭp|KP|37.99|126.3|197
Cary|US|35.79|-78.78|120
Tahoua|NE|14.89|5.27|43
Alexandria|US|38.8|-77.05|120
Tuxtepec|MX|18.09|-96.13|114
Puthia|BD|24.37|88.83|165
Paris 16 Passy|FR|48.86|2.28|268
Zhicheng|CN|30.3|111.5|205
Ang Mo Kio New Town|SG|1.38|103.84|206
Limuru|KE|-1.11|36.64|41
San Miguel del Padrón|CU|23.1|-82.33|96
Tarija|BO|-21.54|-64.73|102
Patos de Minas|BR|-18.58|-46.52|135
Oldenburg|DE|53.14|8.21|240
Paris 17 Batignolles-Monceau|FR|48.88|2.32|268
Matsusaka|JP|34.58|136.54|212
Catamarca|AR|-28.47|-65.79|56
Tochigi|JP|36.38|139.73|212
Bordj Bou Arreridj|DZ|36.07|4.76|3
Dīla|ET|6.42|38.32|2
Jaigaon|IN|26.85|89.38|181
Atibaia|BR|-23.12|-46.55|135
Batāla|IN|31.81|75.2|181
Grenoble|FR|45.18|5.71|268
Sāmarrā’|IQ|34.2|43.89|154
Tempe Junction|US|33.41|-111.94|124
Palmdale|US|34.58|-118.12|104
George Town|MY|5.41|100.34|183
El Achir|DZ|36.06|4.63|3
Hayward|US|37.67|-122.08|104
Orai|IN|25.99|79.45|181
Thốt Nốt|VN|10.27|105.53|171
Gweru|ZW|-19.45|29.82|22
Abaetetuba|BR|-1.72|-48.88|67
Panguíla|AO|-8.69|13.45|32
Chom Thong|TH|13.68|100.48|157
Sunggal|ID|3.58|98.62|174
Salzburg|AT|47.8|13.04|286
Diourbel|SN|14.65|-16.24|15
Ueda|JP|36.4|138.28|212
Aberdeen|HK|22.25|114.15|172
Salinas|US|36.68|-121.66|104
Cuautla|MX|18.81|-98.96|114
Perbaungan|ID|3.57|98.96|174
Nong Chok|TH|13.86|100.86|157
Ussuriysk|RU|43.8|131.96|216
Arif Wala|PK|26.32|66.3|179
Nanpiao|CN|41.1|120.75|205
Livorno|IT|43.54|10.33|272
Río Cuarto|AR|-33.13|-64.35|57
Harar|ET|9.31|42.12|2
Tiraspol|MD|46.84|29.63|245
Enfield Town|GB|51.65|-0.08|259
Westonaria|ZA|-26.32|27.65|23
Lizhi|CN|29.7|107.4|205
Hitachi-Naka|JP|36.4|140.53|212
Saharsa|IN|25.87|86.6|181
Qalyub|EG|30.18|31.21|12
Escuintla|GT|14.3|-90.79|92
Marbella|ES|36.52|-4.89|261
Ereğli|TR|37.51|34.05|252
Batu Pahat|MY|1.85|102.93|183
Sitiawan|MY|4.22|100.7|183
Mariveles|PH|14.43|120.49|188
San Pablo de las Salinas|MX|19.67|-99.09|114
Lampang|TH|18.29|99.49|157
York|GB|53.96|-1.08|259
Bạc Liêu|VN|9.29|105.73|171
Juja|KE|-1.1|37.01|41
Nek’emtē|ET|9.08|36.55|2
Örebro|SE|59.27|15.21|280
Al Miqdādīyah|IQ|33.98|44.94|154
Katsuta|JP|36.38|140.53|212
Malabo|GQ|3.76|8.78|35
Vidisha|IN|23.53|77.81|181
Tuy Hòa|VN|13.1|109.32|171
Yizhou|CN|24.5|108.67|205
Xinqiao|CN|31.07|121.31|205
Sunnyvale|US|37.37|-122.04|104
Tema|GH|5.67|-0.02|1
Yichun|CN|47.72|128.88|205
Đức Phổ|VN|14.81|108.96|171
San Martin Texmelucan de Labastida|MX|19.28|-98.44|114
Ar Ramthā|JO|32.56|36.01|150
Hanumāngarh|IN|29.58|74.33|181
Zemun|RS|44.85|20.4|239
Telford|GB|52.68|-2.45|259
Kisi|NG|9.08|3.85|29
Nilópolis|BR|-22.81|-43.41|135
Villa Canales|GT|14.48|-90.53|92
Guyong|PH|14.84|120.98|188
Settat|MA|33|-7.62|13
Brusque|BR|-27.1|-48.91|135
Paço do Lumiar|BR|-2.53|-44.11|88
Jampur|PK|29.64|70.6|179
Port Louis|MU|-20.16|57.5|299
Kawanishi|JP|34.82|135.42|212
Thānesar|IN|29.97|76.83|181
Kajansi|UG|0.22|32.53|25
Al Ḩawāmidīyah|EG|29.9|31.25|12
Hassan|IN|13.01|76.1|181
Lianghu|CN|29.99|120.9|205
Kishangarh|IN|26.59|74.85|181
Birendranagar|NP|28.6|81.62|180
Dalūpura|IN|28.61|77.32|181
Guangshui|CN|31.62|114|205
Saint-Denis|RE|-20.88|55.45|301
Brăila|RO|45.27|27.97|243
Lyubertsy|RU|55.68|37.89|266
Bumba|CD|2.19|22.47|28
Rudrapur|IN|28.98|79.4|181
La Serena|CL|-29.91|-71.25|133
Miskolc|HU|48.1|20.78|244
Abū Kabīr|EG|30.73|31.67|12
Fu’an|CN|27.09|119.64|205
Kitengela|KE|-1.48|36.96|41
Frisco|US|33.15|-96.82|77
Zhaodong|CN|46.05|125.96|205
Wujiaqu|CN|44.16|87.52|205
Shomolu|NG|6.54|3.37|29
Janzūr|LY|32.82|13.02|48
Xai-Xai|MZ|-25.05|33.64|36
Springfield|US|42.1|-72.59|120
Nalgonda|IN|17.05|79.27|181
Katabi|UG|0.08|32.47|25
Gwangyang|KR|34.94|127.7|204
Kovrov|RU|56.36|41.32|266
Viranşehir|TR|37.22|39.76|252
Noda|JP|35.95|139.87|212
San Cristóbal|DO|18.42|-70.11|134
East Chattanooga|US|35.07|-85.25|120
Limassol|CY|34.68|33.04|190
Kariya|JP|34.98|136.98|212
Pasadena|US|29.69|-95.21|77
Mīt Ghamr|EG|30.72|31.26|12
Sanshui|CN|23.15|112.89|205
Jackson|US|32.3|-90.18|77
Enschede|NL|52.22|6.9|235
Boshan|CN|36.48|117.83|205
Hazāribāgh|IN|23.99|85.36|181
Yangchun|CN|22.17|111.78|205
Souk Ahras|DZ|36.29|7.95|3
Musanze|RW|-1.5|29.63|27
Medinīpur|IN|22.42|87.32|181
Andong|KR|36.57|128.73|204
Bālurghāt|IN|25.22|88.78|181
Pomona|US|34.06|-117.75|104
Valle de La Pascua|VE|9.22|-66.01|74
Chincha Alta|PE|-13.41|-76.13|103
Cairns|AU|-16.92|145.77|230
Fyzābād|IN|26.78|82.15|181
Thị Trấn Thuận Châu|VN|21.44|103.69|171
Dinapore|IN|25.64|85.05|181
Dingzhou|CN|38.51|114.99|205
Kansas City|US|39.11|-94.63|77
As Samawah|IQ|31.33|45.29|154
Porbandar|IN|21.64|69.61|181
Sinp’o|KP|40.04|128.19|197
Pengpu|CN|31.29|121.44|205
Wazirabad|PK|32.44|74.12|179
Lakewood|US|39.7|-105.08|83
Baqubah|IQ|33.75|44.61|154
Sumayl|IQ|36.86|42.85|154
Simele|IQ|36.86|42.85|154
Neuss|DE|51.2|6.69|240
Chenghua|CN|23.46|116.77|205
Songnim-ni|KP|38.76|125.64|197
Bānda|IN|25.48|80.33|181
Cần Giuộc|VN|10.61|106.67|171
Longfeng|CN|46.53|125.1|205
Beining|CN|41.6|121.79|205
Gonbad-e Kāvūs|IR|37.25|55.17|210
Etwatwa|ZA|-26.13|28.45|23
Higashimurayama|JP|35.75|139.47|212
Garanhuns|BR|-8.88|-36.5|129
Hindupur|IN|13.83|77.49|181
Stavanger|NO|58.97|5.73|267
Bintulu|MY|3.17|113.03|184
Poole|GB|50.71|-1.98|259
Akhmīm|EG|26.56|31.75|12
Kohat|PK|33.58|71.45|179
Regensburg|DE|49.02|12.1|240
Layyah|PK|30.96|70.94|179
Girga|EG|26.34|31.89|12
Koforidua|GH|6.09|-0.26|1
Logroño|ES|42.47|-2.45|261
Beāwar|IN|26.1|74.32|181
Shujaabad|PK|29.88|71.29|179
Escondido|US|33.12|-117.09|104
Ṣuwayliḥ|JO|32.02|35.84|150
Erzincan|TR|39.74|39.49|252
Kırşehir|TR|39.15|34.16|252
La Laguna|ES|28.49|-16.32|222
Kokshetau|KZ|53.28|69.39|149
Eminabad|PK|32.04|74.26|179
Anantnag|IN|33.73|75.15|181
Kukichūō|JP|36.07|139.67|212
Badajoz|ES|38.88|-6.97|261
Serilingampalle|IN|17.49|78.3|181
Talcahuano|CL|-36.72|-73.12|133
Chillán|CL|-36.61|-72.1|133
Jaranwala|PK|31.33|73.42|179
Kỳ Anh|VN|18.06|106.3|157
Nong Khaem|TH|13.71|100.35|157
Piedras Negras|MX|28.7|-100.52|111
Kızıltepe|TR|37.19|40.58|252
Musashino|JP|35.71|139.56|212
Paranaguá|BR|-25.52|-48.53|135
Balashikha|RU|55.79|37.95|266
Raigarh|IN|21.9|83.4|181
Gloucester|CA|45.35|-75.63|143
Vryheid|ZA|-27.77|30.79|23
Malkajgiri|IN|17.45|78.53|181
Gimcheon|KR|36.12|128.12|204
Bercham|MY|4.64|101.14|183
Setia Alam|MY|3.1|101.46|183
Bandar Tasik Puteri|MY|3.29|101.47|183
Tordher|PK|33.99|72.29|179
Dili|TL|-8.56|125.57|166
Manama|BH|26.23|50.59|155
Bandar Bukit Raja|MY|3.09|101.43|183
Kampung Pasir Gudang Baru|MY|1.47|103.88|183
Kampung Sungai Glugur|MY|5.37|100.31|183
Kampong Pasir Ris|SG|1.38|103.93|206
Masai|MY|1.49|103.88|183
Kampung Sungai Ara|MY|5.33|100.27|183
Lausanne|CH|46.52|6.63|291
Bukit Panjang New Town|SG|1.38|103.76|206
Praia|CV|14.93|-23.51|223
Pasir Puteh|MY|5.83|102.4|183
Cheras|MY|3.11|101.73|183
Tasek Glugor|MY|5.48|100.5|183
Bayan Lepas|MY|5.3|100.26|183
Seri Kembangan|MY|3.03|101.72|183
Ampang|MY|3.15|101.77|183
Willemstad|CW|12.12|-68.89|82
Yuanlin|TW|23.96|120.58|207
Titiwangsa|MY|3.18|101.7|183
Bern|CH|46.95|7.45|291
Bukit Bintang|MY|3.15|101.71|183
Port Dickson|MY|2.52|101.8|183
Reykjavík|IS|64.14|-21.9|225
San Tung Chung Hang|HK|22.28|113.94|172
Sanxia|TW|24.93|121.37|207
Tung Chung|HK|22.29|113.94|172
Neili|TW|24.97|121.26|207
Taipa|MO|22.16|113.56|186
Winterthur|CH|47.51|8.72|291
Maran|MY|3.59|102.77|183
Sembawang Estate|SG|1.45|103.83|206
Douliu|TW|23.71|120.54|207
Butterworth|MY|5.4|100.36|183
Toufen|TW|24.69|120.91|207
Nantou|TW|23.92|120.66|207
Lahad Datu|MY|5.02|118.33|184
Kuala Krai|MY|5.53|102.2|183
Male|MV|4.18|73.51|298
Taitung|TW|22.76|121.14|207
Queenstown Estate|SG|1.29|103.8|206
Perling|MY|1.48|103.68|183
Ijok|MY|3.32|101.4|183
Sentul|MY|3.18|101.68|183
Seri Manjung|MY|4.2|100.67|183
Bandar Mahkota Cheras|MY|3.05|101.8|183
Taman Melawati|MY|3.21|101.75|183
Thimphu|BT|27.47|89.64|211
Bridgetown|BB|13.11|-59.62|66
Pagoh|MY|2.15|102.77|183
Labuan|MY|5.28|115.25|183
Pendang|MY|6|100.48|183
Bandar Kinrara|MY|3.05|101.64|183
Kuala Nerus|MY|5.37|103.02|183
Nouméa|NC|-22.27|166.45|314
Semenyih|MY|2.95|101.84|183
Marudi|MY|4.18|114.32|184
Fort-de-France|MQ|14.6|-61.07|110
Val Dor|MY|5.25|100.49|183
Kampung Manjoi|MY|4.62|101.07|183
Kepong|MY|3.21|101.64|183
Bukit Timah|SG|1.33|103.79|206
Damansara Damai|MY|3.2|101.59|183
Kampung Sungai Kajang|MY|3.42|101.17|183
Cukai|MY|4.25|103.42|183
Parit Sulung|MY|1.98|102.88|183
Luzern|CH|47.05|8.31|291
Sha Tin Wai|HK|22.38|114.2|172
Cyberjaya|MY|2.92|101.66|183
Putatan|MY|5.93|116.06|184
Donggongon|MY|5.91|116.1|184
Shap Pat Heung|HK|22.42|114.04|172
Keningau|MY|5.34|116.16|184
Suva|FJ|-18.14|178.43|305
Pok Fu Lam|HK|22.27|114.13|172
Luxembourg|LU|49.61|6.13|260
Mbabane|SZ|-26.32|31.13|38
Sankt Gallen|CH|47.42|9.37|291
Ulu Tiram|MY|1.6|103.82|183
Nam Cheong|HK|22.33|114.15|172
Moroni|KM|-11.7|43.26|295
Taman Senai|MY|1.6|103.64|183
Jurong East|SG|1.33|103.74|206
Bandar Saujana Utama|MY|3.21|101.48|183
Serendah|MY|3.36|101.6|183
Segamat|MY|2.51|102.82|183
Kampung Baru Balakong|MY|3.03|101.75|183
Yan Besar|MY|5.8|100.37|183
Tanjong Malim|MY|3.68|101.52|183
Johor Jaya|MY|1.54|103.81|183
Perai|MY|5.38|100.38|183
Gitega|BI|-3.43|29.92|11
Taman Senawang Indah|MY|2.69|101.99|183
Bandar Seri Begawan|BN|4.89|114.94|161
Gelang Patah|MY|1.45|103.59|183
Kangar|MY|6.44|100.2|183
Kulai|MY|1.66|103.6|183
Jelutong|MY|5.39|100.32|183
Jitra|MY|6.27|100.42|183
Lugano|CH|46.01|8.96|291
Mong Kok|HK|22.32|114.17|172
Semporna|MY|4.48|118.61|184
Kempas|MY|1.55|103.7|183
Seremban 2|MY|2.69|101.91|183
Cayenne|GF|4.94|-52.33|75
Parit|MY|4.48|100.92|183
Kampong Sidam|MY|5.53|100.57|183
Setia Tropika|MY|1.55|103.72|183
Kuwait City|KW|29.37|47.97|185
Putra Heights|MY|2.99|101.57|183
Ara Damansara|MY|3.12|101.59|183
Bukit Indah|MY|1.48|103.66|183
Temerluh|MY|3.45|102.42|183
Simpang Renggam|MY|1.82|103.31|183
Kampong Dungun|MY|3.22|101.32|183
Serian|MY|1.17|110.57|184
Simpang Empat|MY|4.95|100.63|183
Siu Lek Yuen|HK|22.38|114.21|172
Honiara|SB|-9.43|159.95|307
Kuala Selangor|MY|3.35|101.25|183
Kampung Bukit Baharu|MY|2.22|102.29|183
Hulu Langat|MY|3.11|101.81|183
Biel/Bienne|CH|47.14|7.25|291
Mamoudzou|YT|-12.78|45.23|300
Bandar Labuan|MY|5.28|115.25|184
Bukit Tengah|MY|5.35|100.44|183
Sau Mau Ping|HK|22.32|114.23|172
Pandamaran|MY|3.01|101.42|183
São Tomé|ST|0.34|6.73|47
Novena|SG|1.32|103.84|206
Kota Tinggi|MY|1.74|103.9|183
Bau|MY|1.42|110.15|184
Sé|MO|22.19|113.55|186
Matilda Estate|SG|1.4|103.9|206
Tiu Keng Leng|HK|22.3|114.25|172
Saint John’s|AG|17.12|-61.84|53
Padang Serai|MY|5.51|100.55|183
LOHAS Park|HK|22.29|114.27|172
Putrajaya|MY|2.94|101.69|183
Sri Petaling|MY|3.07|101.69|183
Taman Melati|MY|3.22|101.72|183
Kuchai Lama|MY|3.08|101.69|183
Port of Spain|TT|10.67|-61.52|126
Saipan|MP|15.21|145.75|321
Marine Parade|SG|1.3|103.91|206
Thun|CH|46.75|7.62|291
Bellinzona|CH|46.19|9.02|291
Köniz|CH|46.92|7.41|291
Apia|WS|-13.83|-171.77|302
Tarawa|KI|1.33|172.98|323
Keat Hong Village|SG|1.38|103.74|206
Yew Tee|SG|1.4|103.75|206
Fribourg|CH|46.8|7.15|291
La Chaux-de-Fonds|CH|47.1|6.83|291
Banjul|GM|13.45|-16.58|7
Schaffhausen|CH|47.7|8.63|291
Luhuan|MO|22.12|113.55|186
Port-Vila|VU|-17.74|168.31|304
Chur|CH|46.85|9.53|291
Rapperswil|CH|47.23|8.82|291
Uster|CH|47.35|8.72|291
Sitten|CH|46.23|7.36|291
Neuchâtel|CH|46.99|6.93|291
Monaco|MC|43.74|7.42|265
Eunos|SG|1.32|103.9|206
Emmen|CH|47.08|8.27|291
Zug|CH|47.17|8.52|291
Yverdon-les-Bains|CH|46.78|6.64|291
Vernier|CH|46.22|6.08|291
Oranjestad|AW|12.52|-70.03|63
Boon Lay|SG|1.31|103.69|206
George Town|KY|19.29|-81.37|76
Yio Chu Kang|SG|1.39|103.85|206
Saint Helier|JE|49.19|-2.1|253
MacPherson|SG|1.33|103.88|206
Gibraltar|GI|36.14|-5.35|248
Papeete|PF|-17.53|-149.57|322
Douglas|IM|54.15|-4.48|251
Montreux|CH|46.43|6.91|291
Frauenfeld|CH|47.56|8.9|291
Majuro|MH|7.09|171.38|310
Kriens|CH|47.03|8.29|291
Wetzikon|CH|47.33|8.8|291
Teck Whye|SG|1.38|103.75|206
Kingstown|VC|13.16|-61.23|140
Zhuojiacun|MO|22.16|113.56|186
Wil|CH|47.46|9.05|291
Bulle|CH|46.62|7.06|291
Anak Bukit|SG|1.34|103.77|206
Victoria|SC|-4.62|55.46|297
Horgen|CH|47.26|8.6|291
Nuku‘alofa|TO|-21.14|-175.2|324
Lai Chi Van|MO|22.12|113.55|186
Marsiling|SG|1.43|103.77|206
Kreuzlingen|CH|47.65|9.18|291
Opfikon|CH|47.43|8.58|291
Aarau|CH|47.39|8.04|291
Renens|CH|46.54|6.59|291
Dietikon|CH|47.4|8.4|291
Baar|CH|47.2|8.53|291
Bülach|CH|47.52|8.54|291
Andorra la Vella|AD|42.51|1.52|236
Riehen|CH|47.58|7.65|291
Castries|LC|14|-61.01|138
Sungai Simpang|SG|1.44|103.83|206
Charlotte Amalie|VI|18.34|-64.93|139
Roseau|DM|15.3|-61.39|85
Saint Peter Port|GG|49.46|-2.54|249
Kampong Loyang|SG|1.38|103.96|206
Nuuk|GL|64.18|-51.72|121
Belmopan|BZ|17.25|-88.76|68
Avarua|CK|-21.21|-159.78|320
Tórshavn|FO|62.01|-6.77|224
Basseterre|KN|17.3|-62.72|137
Pago Pago|AS|-14.28|-170.7|315
Basse-Terre|GP|16|-61.73|91
Mariehamn|AX|60.1|19.93|263
Kralendijk|BQ|12.15|-68.27|101
Road Town|VG|18.43|-64.62|144
Saint George's|GD|12.05|-61.75|90
Palikir|FM|6.92|158.16|318
Valletta|MT|35.9|14.51|262
Funafuti|TV|-8.52|179.19|306
Saint-Pierre|PM|46.78|-56.18|115
Gustavia|BL|17.89|-62.85|136
Marigot|MF|18.07|-63.08|109
Vaduz|LI|47.14|9.52|284
San Marino|SM|43.94|12.45|274
Cockburn Town|TC|21.46|-71.14|89
Longyearbyen|SJ|78.22|15.65|147
Stanley|FK|-51.69|-57.86|228
The Valley|AI|18.22|-63.06|52
Ciudad de la Paz|GQ|1.59|10.82|35
Philipsburg|SX|18.03|-63.05|105
Flying Fish Cove|CX|-10.42|105.68|293
Mata-Utu|WF|-13.28|-176.17|325
Yaren|NR|-0.55|166.93|311
Hagåtña|GU|13.48|144.75|308
Hamilton|BM|32.29|-64.78|221
Kingston|NF|-29.05|167.97|313
Vatican City|VA|41.9|12.45|285
Jamestown|SH|-15.92|-5.72|227
Alofi|NU|-19.05|-169.92|312
West Island|CC|-12.16|96.82|294
Adamstown|PN|-25.07|-130.1|317
Port-aux-Français|TF|-49.35|70.22|296
Grytviken|GS|-54.28|-36.51|226
Plymouth|MS|16.71|-62.21|118
Ngerulmud|PW|7.5|134.62|316`
};
