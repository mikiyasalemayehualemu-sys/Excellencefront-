import belgianWaffle from '../assets/Belgian waffle.png';
import chocolate from '../assets/chocholate.png';
import croissantSandwich from '../assets/croissant breakfast sandwich.png';

export const translations = {
    EN: {
        // Navigation
        nav: {
            home: 'Home',
            features: 'Features',
            menu: 'Menu',
            gallery: 'Gallery',
            visit: 'Visit'
        },

        // Hero Section
        hero: {
            established: 'Est. 2012',
            title: 'Ethiopian',
            titleAccent: 'Excellence.',
            description: 'Experience authentic Ethiopian coffee culture at Africa Ave, around Dembel. We roast premium beans from Sidama\'s highlands, bringing you the finest specialty coffee in Addis Ababa.',
            cta: 'View Menu'
        },

        // Features Section
        features: {
            subtitle: 'What Makes Us Special',
            title: 'Our',
            titleAccent: 'Craft.',
            items: [
                {
                    title: 'Small Batch Roasting',
                    description: 'We roast only 5kg at a time, ensuring precise temperature control and consistent quality in every batch.'
                },
                {
                    title: 'Ethiopian Origins',
                    description: 'Sourced from high-altitude farms in Sidama, our beans are grown in volcanic soil at 1,800-2,200 meters elevation.'
                },
                {
                    title: 'Premium Quality',
                    description: 'Every bean is carefully selected and roasted to perfection, ensuring the highest quality in every cup.'
                },
                {
                    title: 'Authentic Experience',
                    description: 'Experience the rich heritage of Ethiopian coffee culture in every sip, from bean to cup.'
                }
            ]
        },

        // Menu Section
        menu: {
            subtitle: 'The Peak Selection',
            title: 'Pure',
            titleAccent: 'Peak.',
            coffee: 'Coffee',
            tea: 'Tea & Beverages',
            bites: 'Bites & Treats',
            items: {
                coffee: [
                    { name: 'Signature Espresso', price: '$3.50', desc: 'Rich and bold specialty roast' },
                    { name: 'Creamy Latte', price: '$4.50', desc: 'Smooth milk with a velvet finish' },
                    { name: 'Pour Over', price: '$5.00', desc: 'Hand-crafted single-origin brew' },
                ],
                bites: [
                    { name: 'Signature Burger', price: '$12.50', desc: 'Juicy beef, aged cheddar, toasted brioche' },
                    { name: 'Artisan Pizza', price: '$14.00', desc: 'Stone-baked with fresh basil and mozzarella' },
                    { name: 'Roasted Meat', price: '$16.50', desc: 'Slow-roasted artisan cuts with herb butter' },
                    { name: 'Fresh Croissant', price: '$4.00', desc: 'Buttery and flaky everyday bake' },
                ]
            }
        },

        // Gallery Section
        gallery: {
            subtitle: 'Our Space',
            title: 'Experience',
            titleAccent: 'Excellence.',
            description: 'Step into our cozy roastery around Dembel. From artisan coffee to fresh desserts, every corner tells a story of Ethiopian hospitality and craftsmanship.',
            items: [
                {
                    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop',
                    title: 'The Roast',
                    description: 'Witness the art of roasting where green beans transform into aromatic perfection.'
                },
                {
                    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop',
                    title: 'Morning Light',
                    description: 'Start your day with the warm embrace of sunlight and freshly brewed coffee.'
                },
                {
                    url: belgianWaffle,
                    title: 'Belgian Waffle',
                    description: 'Golden, crispy waffles served with your choice of sweet toppings.'
                },
                {
                    url: chocolate,
                    title: 'Chocolate Delight',
                    description: 'Rich and creamy chocolate indulgence for the perfect treat.'
                },
                {
                    url: croissantSandwich,
                    title: 'Croissant Sandwich',
                    description: 'Flaky croissant filled with savory ingredients for a perfect breakfast.'
                },
            ]
        },

        // Contact Section
        contact: {
            subtitle: 'Get In Touch',
            title: 'Visit',
            titleAccent: 'Us.',
            description: 'Located at Africa Ave, around Dembel, Addis Ababa. Open daily for coffee lovers seeking authentic Ethiopian roasts and warm hospitality.',
            directLine: 'Direct Line',
            roastHouse: 'Excellence Cafe and Coffee Roaster',
            location: 'XQM8+33V, Addis Ababa',
            socialStory: 'Social Story',
            whatsapp: 'WhatsApp Excellence'
        },

        // Testimonials Section
        testimonials: {
            title: 'Community',
            titleAccent: 'Love.',
            subtitle: 'What people say',
            items: [
                { name: 'Sarah J.', role: 'Coffee Lover', quote: 'The best roast I have tasted in Addis! The Sidama Natural is absolutely incredible.' },
                { name: 'Michael T.', role: 'Daily Regular', quote: 'Great vibes, amazing staff, and the burgers are a hidden gem. My office away from office.' },
                { name: 'Hanna B.', role: 'Foodie', quote: 'Excellence brings a modern touch to Ethiopian coffee culture. Love the details in every cup.' },
                { name: 'David R.', role: 'Tourist', quote: 'Stumbled upon this place near Dembel. The hospitality is as warm as the coffee!' }
            ]
        },

        // Newsletter Section
        newsletter: {
            title: 'Join the Coffee Club',
            description: 'Get the latest roast drops and exclusive event invites.',
            placeholder: 'Enter your email',
            button: 'Subscribe',
            success: 'Welcome to the club! ☕'
        },

        // SEO
        seo: {
            title: 'Excellence Cafe and Coffee Roaster | Authentic Ethiopian Specialty Roastery',
            description: 'Experience the finest Ethiopian coffee at Excellence Cafe and Coffee Roaster. Premium single-origin beans, artisan roasting, and a warm community atmosphere in Addis Ababa.'
        }
    },

    AM: {
        // Navigation (Amharic)
        nav: {
            home: 'መነሻ',
            features: 'ባህሪያት',
            menu: 'ምናሌ',
            gallery: 'ማዕከለ-ስዕል',
            visit: 'ይጎብኙን'
        },

        // Hero Section
        hero: {
            established: 'ተመስርቷል 2012',
            title: 'የኢትዮጵያ',
            titleAccent: 'ልቀት።',
            description: 'በአፍሪካ አቬኑ፣ ደምበል አካባቢ እውነተኛ የኢትዮጵያ ቡና ባህልን ይለማመዱ። ከሲዳማ ከፍተኛ ቦታዎች የተመረጡ ፕሪሚየም ቡና እናቀምሳለን።',
            cta: 'ምናሌ ይመልከቱ'
        },

        // Features Section
        features: {
            subtitle: 'ልዩ የሚያደርገን',
            title: 'የእኛ',
            titleAccent: 'ጥበብ።',
            items: [
                {
                    title: 'አነስተኛ ምርት ማቃጠል',
                    description: 'በአንድ ጊዜ 5 ኪሎ ብቻ እናቃጥላለን፣ ትክክለኛ የሙቀት መቆጣጠሪያ እና በእያንዳንዱ ምርት ላይ ተከታታይ ጥራት እናረጋግጣለን።'
                },
                {
                    title: 'የኢትዮጵያ መነሻ',
                    description: 'ከሲዳማ ከፍተኛ ቦታ እርሻዎች የተገኘ፣ ቡናችን በ1,800-2,200 ሜትር ከፍታ ላይ በእሳተ ገሞራ አፈር ውስጥ ያድጋል።'
                },
                {
                    title: 'ፕሪሚየም ጥራት',
                    description: 'እያንዳንዱ ቡና በጥንቃቄ የተመረጠ እና በፍፁምነት የተጠበሰ ነው፣ ይህም በእያንዳንዱ ስኒ ውስጥ ከፍተኛ ጥራትን ያረጋግጣል።'
                },
                {
                    title: 'እውነተኛ ተሞክሮ',
                    description: 'ከጥሬ እህል እስከ ስኒ ድረስ በእያንዳንዱ ሲፕ የኢትዮጵያ ቡና ባህልን የበለፀገ ቅርስ ይለማመዱ።'
                }
            ]
        },

        // Menu Section
        menu: {
            subtitle: 'ምርጥ ምርጫ',
            title: 'ንጹህ',
            titleAccent: 'ጫፍ።',
            coffee: 'ቡና',
            tea: 'ሻይ እና መጠጦች',
            bites: 'መክሰስ እና ጣፋጮች',
            items: {
                coffee: [
                    { name: 'ልዩ ኤስፕሬሶ', price: '$3.50', desc: 'የበለፀገ እና ደማቅ ልዩ ጥብስ' },
                    { name: 'ክሬም ላቲ', price: '$4.50', desc: 'ለስላሳ ወተት ከቬልቬት ጋር' },
                    { name: 'ፖር ኦቨር', price: '$5.00', desc: 'በእጅ የተሰራ ነጠላ-ምንጭ ጠመቃ' },
                ],
                bites: [
                    { name: 'ልዩ በርገር', price: '$12.50', desc: 'ጭማቂ በሬ ሥጋ፣ ያረጀ ቼዳር፣ የተጠበሰ ብሪዮሽ' },
                    { name: 'አርቲሳን ፒዛ', price: '$14.00', desc: 'ከድንጋይ የተጋገረ ትኩስ ባሲል እና ሞዛሬላ ጋር' },
                    { name: 'የተጠበሰ ስጋ', price: '$16.50', desc: 'ዝግ ብሎ የተጠበሰ ጥበባዊ ቁርጥራጮች ከዕፅዋት ቅቤ ጋር' },
                    { name: 'ትኩስ ክሮሳንት', price: '$4.00', desc: 'ቅቤ እና የሚሰባበር የዕለት ተዕለት መጋገሪያ' },
                ]
            }
        },

        // Gallery Section
        gallery: {
            subtitle: 'የእኛ ቦታ',
            title: 'ይለማመዱ',
            titleAccent: 'ልቀት።',
            description: 'በደምበል አካባቢ ወደሚገኘው ምቹ ቡና ማቃጠያችን ይግቡ። ከጥበብ ቡና እስከ ትኩስ ጣፋጮች፣ እያንዳንዱ ጥግ የኢትዮጵያ መስተንግዶ እና ጥበብ ታሪክ ይነግራል።',
            items: [
                {
                    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop',
                    title: 'ጥብስ',
                    description: 'አረንጓዴው ቡና ወደ መዓዛ ፍፁምነት ሲቀየር የጥብሱን ጥበብ መስክሩ።'
                },
                {
                    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop',
                    title: 'የጠዋት ብርሃን',
                    description: 'ቀንዎን በፀሐይ ብርሃን እና አዲስ በተፈላ ቡና ሙቅ እቅፍ ይጀምሩ።'
                },
                {
                    url: belgianWaffle,
                    title: 'ቤልጂየም ዋፍል',
                    description: 'ወርቃማ እና ጥርት ያለ ዋፍል ከጣፋጭ ምርጫዎች ጋር።'
                },
                {
                    url: chocolate,
                    title: 'ቸኮሌት',
                    description: 'ለፍፁም መስተንግዶ የሚሆን የበለፀገ ክሬም ቸኮሌት።'
                },
                {
                    url: croissantSandwich,
                    title: 'ክሮሳንት ሳንድዊች',
                    description: 'ለቁርስ የሚሆን የሚፈረካከስ ክሮሳንት ከጣፋጭ ነገሮች ጋር።'
                },
            ]
        },

        // Contact Section
        contact: {
            subtitle: 'ያግኙን',
            title: 'ይጎብኙን',
            titleAccent: '።',
            description: 'በአፍሪካ አቬኑ፣ ደምበል አካባቢ፣ አዲስ አበባ። ለእውነተኛ የኢትዮጵያ ቡና እና ሞቅ ያለ መስተንግዶ ለሚፈልጉ ቡና ወዳጆች በየቀኑ ክፍት።',
            directLine: 'ቀጥተኛ መስመር',
            roastHouse: 'ኤክሰለንስ ካፌ እና ቡና ሮስተር',
            location: 'XQM8+33V, አዲስ አበባ',
            socialStory: 'ማህበራዊ ታሪክ',
            whatsapp: 'ዋትስአፕ ኤክሰለንስ'
        },

        // Testimonials Section
        testimonials: {
            title: 'የማህበረሰብ',
            titleAccent: 'ፍቅር።',
            subtitle: 'ሰዎች ምን ይላሉ',
            items: [
                { name: 'ሳራ ጄ.', role: 'ቡና ወዳጅ', quote: 'በአዲስ አበባ የቀመስኩት ምርጥ ጥብስ! ሲዳማ ናቹራል ፍጹም አስገራሚ ነው።' },
                { name: 'ሚካኤል ቲ.', role: 'ዕለተ ደንበኛ', quote: 'ምርጥ ድባብ፣ አስገራሚ ሰራተኞች፣ እና በርገሮቹ የተደበቀ ሀብት ናቸው። ከቢሮ ውጪ ያለ ቢሮዬ።' },
                { name: 'ሃና ቢ.', role: 'ምግብ ወዳጅ', quote: 'ኤክሰለንስ ለኢትዮጵያ ቡና ባህል ዘመናዊ መልክ ይሰጣል። በእያንዳንዱ ስኒ ውስጥ ያለው ዝርዝር ይገርማል።' },
                { name: 'ዳዊት አ.', role: 'ጎብኚ', quote: 'ደምበል አካባቢ ይህን ቦታ በአጋጣሚ አገኘሁት። መስተንግዶው ልክ እንደ ቡናው ሞቅ ያለ ነው!' }
            ]
        },

        // Newsletter Section
        newsletter: {
            title: 'የቡና ክለብ ይቀላቀሉ',
            description: 'የቅርብ ጊዜ የጥብስ መረጃዎችን እና የልዩ ዝግጅት ግብዣዎችን ያግኙ።',
            placeholder: 'ኢሜይልዎ',
            button: 'ይመዝገቡ',
            success: 'እንኳን ወደ ክለቡ በደህና መጡ! ☕'
        },

        // SEO
        seo: {
            title: 'ኤክሰለንስ ካፌ እና ቡና ሮስተር | እውነተኛ የኢትዮጵያ ልዩ ጥብስ',
            description: 'በኤክሰለንስ ካፌ እና ቡና ሮስተር ምርጡን የኢትዮጵያ ቡና ይለማመዱ። ፕሪሚየም ነጠላ-ምንጭ ቡናዎች፣ ጥበባዊ አቃጠል፣ እና በአዲስ አበባ ሞቅ ያለ የማህበረሰብ ድባብ።'
        }
    },

    OM: {
        // Navigation (Oromo)
        nav: {
            home: 'Mana',
            features: 'Amaloota',
            menu: 'Menyuu',
            gallery: 'Gaaleerii',
            visit: 'Nu Daawwadha'
        },

        // Hero Section
        hero: {
            established: 'Hundeeffame 2012',
            title: 'Itoophiyaa',
            titleAccent: 'Olaantummaa.',
            description: 'Aadaa bunaa Itoophiyaa dhugaa Africa Ave, naannoo Dembel keessatti muuxannoo argadhaa. Buna filatamaa gaarran Sidaamaa irraa guutamee isinii dhiyeessina.',
            cta: 'Menyuu Ilaali'
        },

        // Features Section
        features: {
            subtitle: 'Waan Nu Addaa Godhu',
            title: 'Ogummaa',
            titleAccent: 'Keenyaa.',
            items: [
                {
                    title: 'Gubuu Baachii Xiqqaa',
                    description: 'Yeroo tokko kiiloo 5 qofa gubnaa, to\'annoo ho\'a sirrii fi qulqullina wal-fakkaataa baachii hundumaa mirkaneessina.'
                },
                {
                    title: 'Ka\'umsa Itoophiyaa',
                    description: 'Qonnaa gaarran Sidaamaa irraa argame, bunni keenya biyyoo voolkaanoo keessatti meetira 1,800-2,200 ol\'aanaa irratti guddifama.'
                },
                {
                    title: 'Qulqullina Olaanaa',
                    description: 'Bunni hundi of eeggannoon filatamee fi sirriitti gubama, kunis qulqullina olaanaa haraa keessatti mirkaneessa.'
                },
                {
                    title: 'Muuxannoo Dhugaa',
                    description: 'Seenaa aadaa bunaa Itoophiyaa dhugaa haraa irraa kaasee hanga haraatti sipii hunda keessatti muuxannoo argadhaa.'
                }
            ]
        },

        // Menu Section
        menu: {
            subtitle: 'Filannoo Filatamaa',
            title: 'Qulqulluu',
            titleAccent: 'Fiige.',
            coffee: 'Bunaa',
            tea: 'Shaayii fi Dhugaatii',
            bites: 'Nyaata Salphaa fi Mi\'eessituu',
            items: {
                coffee: [
                    { name: 'Espresso Mallattoo', price: '$3.50', desc: 'Gubaa addaa sooressaa fi jabaa' },
                    { name: 'Latte Kirimii', price: '$4.50', desc: 'Aannan lallaafaa xumura velvet waliin' },
                    { name: 'Pour Over', price: '$5.00', desc: 'Hariaan kan qophaa\'e burqaa tokkoo' },
                ],
                bites: [
                    { name: 'Burger Mallattoo', price: '$12.50', desc: 'Foon loonii cuunfaa, cheddar dulloome, brioche gubate' },
                    { name: 'Pizza Aartii', price: '$14.00', desc: 'Dhagaa irratti kan gubate basil fi mozzarella qulqulluu waliin' },
                    { name: 'Foon Gubate', price: '$16.50', desc: 'Suuta kan gubate murtoo aartii qamuura waliin' },
                    { name: 'Croissant Qulqulluu', price: '$4.00', desc: 'Dhadhaa fi kan caccabu bakes guyyaa guyyaa' },
                ]
            }
        },

        // Gallery Section
        gallery: {
            subtitle: 'Iddoo Keenyaa',
            title: 'Muuxannoo',
            titleAccent: 'Olaantummaa.',
            description: 'Mana gubuu bunaa keenyaa mijataa naannoo Dembel keessatti seenaa. Bunaa ogummaa irraa kaasee hanga mi\'eessituuwwan haaraa, golee hunduu seenaa keessummaa fi ogummaa Itoophiyaa hima.',
            items: [
                {
                    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop',
                    title: 'Gubaa',
                    description: 'Yeroo bunni magariisaa gara urgaa\'aa guutuutti jijjiiramu ogummaa gubuu ilaalaa.'
                },
                {
                    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop',
                    title: 'Ifa Ganamaa',
                    description: 'Guyyaa keessan ho\'a aduu fi buna haaraa waadame waliin jalqabaa.'
                },
                {
                    url: belgianWaffle,
                    title: 'Waffle Belgiya',
                    description: 'Waffle dammaa fi qulqulluu filannoo mi\'aawaa waliin dhiyaatu.'
                },
                {
                    url: chocolate,
                    title: 'Chokolaataa',
                    description: 'Chokolaataa sooressaa fi kirimii qabu kan yeroo hundaaf ta\'u.'
                },
                {
                    url: croissantSandwich,
                    title: 'Sandwich Croissant',
                    description: 'Croissant caccabu kan ciree guutuuf dhiyaatu.'
                },
            ]
        },

        // Contact Section
        contact: {
            subtitle: 'Nu Quunnamaa',
            title: 'Nu Daawwadha',
            titleAccent: '.',
            description: 'Africa Ave, naannoo Dembel, Finfinnee keessatti argama. Guyyaa guyyaan jaalattoota bunaa gubaa dhugaa Itoophiyaa fi keessummaa ho\'aa barbaadaniif banamee jira.',
            directLine: 'Sarara Kallattii',
            roastHouse: 'Excellence Cafe fi Roaster Bunaa',
            location: 'XQM8+33V, Finfinnee',
            socialStory: 'Seenaa Hawaasaa',
            whatsapp: 'WhatsApp Excellence'
        },

        // Testimonials Section
        testimonials: {
            title: 'Jaalala',
            titleAccent: 'Hawaasaa.',
            subtitle: 'Namoonni Maal Jedhu',
            items: [
                { name: 'Saaraa J.', role: 'Jaalattuu Bunaa', quote: 'Gubaa hunda caalu Finfinnee keessatti dhandhame! Sidama Natural dhugumatti ajaa\'iba.' },
                { name: 'Mikaa\'el T.', role: 'Maamila Guyyaa', quote: 'Hafuura gaarii, hojjettoota dinqisiisoo, fi burgeroonni isaanii qabeenya dhokataa dha.' },
                { name: 'Haannaa B.', role: 'Jaalattuu Nyaataa', quote: 'Excellence aadaa bunaa Itoophiyaatiif tuqa ammayyaa kenna. Iccitii haraa hunda keessa jiru nan jaalladha.' },
                { name: 'Daawit R.', role: 'Daawwataa', quote: 'Bakka kana naannoo Dembel tasaan argadhe. Keessummoon isaanii akkuma buna isaanii ho\'aadha!' }
            ]
        },

        // Newsletter Section
        newsletter: {
            title: 'Miseensa Bunaa Ta\'aa',
            description: 'Oduu gubaa haaraa fi afeerraa sagantaa addaa argadhaa.',
            placeholder: 'Imeelii keessan',
            button: 'Galmaa\'aa',
            success: 'Baga nagaan dhuftan! ☕'
        },

        // SEO
        seo: {
            title: 'Excellence Cafe fi Roaster Bunaa | Gubaa Addaa Itoophiyaa Dhugaa',
            description: 'Excellence keessatti buna Itoophiyaa isa hunda caalu dhandhamaa. Buna qulqulluu, gubaa ogummaa, fi hafuura hawaasaa ho\'aa Finfinnee keessatti.'
        }
    },

    TI: {
        // Navigation (Tigrinya)
        nav: {
            home: 'ገጽ ቀዳማይ',
            features: 'ባህርያት',
            menu: 'መዝገብ መግቢ',
            gallery: 'ስእሊ ቤት',
            visit: 'ብጽሑና'
        },

        // Hero Section
        hero: {
            established: 'ተመስሪቱ 2012',
            title: 'ኢትዮጵያዊ',
            titleAccent: 'ምርጫ።',
            description: 'ኣብ ኣፍሪካ ኣቬኑ፣ ደምበል ከባቢ ሓቀኛ ባህሊ ቡን ኢትዮጵያ ተመክሩ። ካብ ላዕለዋይ ቦታታት ሲዳማ ዝተመረጸ ፕሪሚየም ቡን ንቐምሰልኩም።',
            cta: 'መዝገብ መግቢ ርአዩ'
        },

        // Features Section
        features: {
            subtitle: 'ዝፍለየና',
            title: 'ስራሕና',
            titleAccent: 'ጥበብ።',
            items: [
                {
                    title: 'ንእሽቶ ምርት ምቕማጥ',
                    description: 'ኣብ ሓደ እዋን 5 ኪሎ ጥራይ ንቐምጥ፣ ቅኑዕ ምቁጽጻር ሙቐት ከምኡውን ኣብ ነፍሲ ወከፍ ምርት ቀጻሊ ጽሬት ንረጋግጽ።'
                },
                {
                    title: 'ኢትዮጵያዊ ምንጪ',
                    description: 'ካብ ላዕለዋይ ቦታ እርሻታት ሲዳማ ዝተረኽበ፣ ቡንና ኣብ 1,800-2,200 ሜትር ላዕለዋይነት ኣብ ቮልካኒክ ሓመድ ይዓቢ።'
                },
                {
                    title: 'ፕሪሚየም ጽሬት',
                    description: 'ነፍሲ ወከፍ ቡን ብጥንቃቐ ዝተመረጸን ክሳብ ፍጽምና ዝተጠበሰን እዩ፣ እዚ ድማ ኣብ ነፍሲ ወከፍ መስተ ላዕለዋይ ጽሬት የረጋግጽ።'
                },
                {
                    title: 'ሓቀኛ ተሞክሮ',
                    description: 'ካብ ጥረ ፍረ ክሳብ መስተ ኣብ ነፍሲ ወከፍ ጽዋዕ ናይ ኢትዮጵያ ቡን ባህሊ ሃብታም ውርስ ተመክሩ።'
                }
            ]
        },

        // Menu Section
        menu: {
            subtitle: 'ምርጫ ጫፍ',
            title: 'ንጹህ',
            titleAccent: 'ጫፍ።',
            coffee: 'ቡን',
            tea: 'ሻሂ ከምኡውን መስተ',
            bites: 'መክሰስ ከምኡውን ጣፍ',
            items: {
                coffee: [
                    { name: 'ፍሉይ ኤስፕሬሶ', price: '$3.50', desc: 'ሃብታምን ድሙቕን ፍሉይ ጥብሲ' },
                    { name: 'ክሬም ላቲ', price: '$4.50', desc: 'ልስሉስ ጸባ ምስ ቬልቬት መወዳእታ' },
                    { name: 'ፖር ኦቨር', price: '$5.00', desc: 'ብኢድ ዝተሰርሐ ንጽል-ምንጪ መስተ' },
                ],
                bites: [
                    { name: 'ፍሉይ በርገር', price: '$12.50', desc: 'ፈሳሲ ስጋ፣ ዝኣረገ ቸዳር፣ ዝተጠበሰ ብሪዮሽ' },
                    { name: 'ኣርቲሳን ፒዛ', price: '$14.00', desc: 'ብእምኒ ዝተሰርሐ ምስ ሓድሽ ባሲልን ሞዛረላን' },
                    { name: 'ዝተጠበሰ ስጋ', price: '$16.50', desc: 'ብዝሓ ዝተጠበሰ ጥበባዊ ቆራራጽ ምስ ፐርሰመሎ ጠስሚ' },
                    { name: 'ሓድሽ ክሮሳንት', price: '$4.00', desc: 'ጠስሚን ዝፈርከስን መዓልታዊ መጋገሪ' },
                ]
            }
        },

        // Gallery Section
        gallery: {
            subtitle: 'ቦታና',
            title: 'ተመክሩ',
            titleAccent: 'ምርጫ።',
            description: 'ናብ ምቹእ ቤት ምቕማጥ ቡንና ኣብ ደምበል ከባቢ ኣትዉ። ካብ ጥበባዊ ቡን ክሳዕ ፍሩይ ጣፍ፣ ነፍሲ ወከፍ ኩርናዕ ታሪኽ መስተንክር ከምኡውን ጥበብ ኢትዮጵያ ይዛረብ።',
            items: [
                {
                    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=2078&auto=format&fit=crop',
                    title: 'ጥብሲ',
                    description: 'እቲ ቀጠልያ ቡን ናብ መዓዛ ፍጹምነት ክቕየር ከሎ ጥበብ ምቕማጥ መስክሩ።'
                },
                {
                    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop',
                    title: 'ናይ ንጉሆ ብርሃን',
                    description: 'መዓልትኹም ብሙቐት ጸሓይን ሓድሽ ዝተጠበሰ ቡንን ጀምር።'
                },
                {
                    url: belgianWaffle,
                    title: 'ቤልጂየም ዋፍል',
                    description: 'ወርቃማ ዋፍል ምስ ምቁር መመረጺታት ይቐርብ።'
                },
                {
                    url: chocolate,
                    title: 'ቸኮሌት',
                    description: 'ንፍሉይ ጊዜ ዝኸውን ሃብታም ክሬም በለፀገ ቸኮሌት።'
                },
                {
                    url: croissantSandwich,
                    title: 'ክሮሳንት ሳንድዊች',
                    description: 'ንቁርሲ ዝኸውን ዝፈርከስ ክሮሳንት።'
                },
            ]
        },

        // Contact Section
        contact: {
            subtitle: 'ተራኸቡና',
            title: 'ብጽሑና',
            titleAccent: '።',
            description: 'ኣብ ኣፍሪካ ኣቬኑ፣ ደምበል ከባቢ፣ ኣዲስ ኣበባ ይርከብ። ንመዓልታዊ ንፈተውቲ ቡን ሓቀኛ ምቕማጥ ኢትዮጵያ ከምኡውን ውዑይ መስተንክር ዝደልዩ ክፉት።',
            directLine: 'ቀጥታዊ መስመር',
            roastHouse: 'ኤክሰለንስ ካፌ እና መቀመጥን',
            location: 'XQM8+33V, አዲስ አበባ',
            socialStory: 'ማሕበራዊ ታሪኽ',
            whatsapp: 'ዋትስአፕ ኤክሰለንስ'
        },

        // Testimonials Section
        testimonials: {
            title: 'ፍቕሪ',
            titleAccent: 'ማሕበረሰብ።',
            subtitle: 'ሰባት እንታይ ይብሉ',
            items: [
                { name: 'ሳራ ጄ.', role: 'ፈታዊት ቡን', quote: 'ኣብ ኣዲስ ኣበባ ዝጠዓምክዎ ዝበለጸ ጥብሲ! ሲዳማ ናቹራል ብሓቂ ዘገርም እዩ።' },
                { name: 'ሚካኤል ቲ.', role: 'መዓልታዊ ዓማዊለ', quote: 'ቡሉጽ መንፈስ፣ ዘገርሙ ሰራሕተኛታት፣ ከምኡውን እቲ በርገር ዝተሓብአ ሃብቲ እዩ።' },
                { name: 'ሃና ቢ.', role: 'ፈታዊት መግቢ', quote: 'ኤክሰለንስ ንባህሊ ቡን ኢትዮጵያ ዘመናዊ መልክዕ ይህብ. አብ ነፍሲ ወከፍ ጭዋዕ ዘለው ዝርዝር ይፌትውዎ.' },
                { name: 'ዳዊት አ.', role: 'በጻሒ', quote: 'ደምበል ከባቢ ነዚ ቦታ ብኣጋጣሚ ረኺበዮ። እቲ መስተንግዶ ልክዕ ከምቲ ቡን ሙቐት ዘለዎ እዩ!' }
            ]
        },

        // Newsletter Section
        newsletter: {
            title: 'ኣባል ክለብ ቡን ኩኑ',
            description: 'ናይ መወዳእታ ዜና ጥብሲ ከምኡውን ፍሉይ ዕድመታት ተረክቡ።',
            placeholder: 'ኢሜይልኩም',
            button: 'ተመዝገቡ',
            success: 'እንቋዕ ብደሓን መጻእኩም! ☕'
        },

        // SEO
        seo: {
            title: 'ኤክሰለንስ ካፌ እና መቀመጥን | ሃቀኛ ፍሉይ ጥብሲ ኢትዮጵያ',
            description: 'አብ ኤክሰለንስ ካፌ እና መቀመጥን እቲ ዝበለጸ ናይ ኢትዮጵያ ቡን ተመክሩ. ፕሪሚየም ፍሉይ ቡን፣ ጥበባዊ ጥብሲ፣ ክምኡውን አብ አዲስ አበባ ዘለው ውዑይ ናይ ማህበረሰብ መንፈስ.'
        }
    }
};

export type Language = keyof typeof translations;
export type TranslationKey = typeof translations.EN;
