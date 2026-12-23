-- Roles
CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (user_id = (select auth.uid()));

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- Emails that become site admins once their owner signs in with a verified email.
CREATE TABLE public.admin_emails (
  email text PRIMARY KEY
);
GRANT ALL ON public.admin_emails TO service_role;
ALTER TABLE public.admin_emails ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.grant_admin_for_listed_email()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.email IS NOT NULL AND NEW.email_confirmed_at IS NOT NULL
     AND EXISTS (SELECT 1 FROM public.admin_emails a WHERE lower(a.email) = lower(NEW.email)) THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.grant_admin_for_listed_email() FROM public, anon, authenticated;

CREATE TRIGGER grant_admin_for_listed_email
  AFTER INSERT OR UPDATE OF email, email_confirmed_at ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.grant_admin_for_listed_email();

-- Catalog
CREATE TABLE public.categories (
  id text PRIMARY KEY,
  name_en text NOT NULL,
  name_ar text NOT NULL DEFAULT '',
  blurb_en text NOT NULL DEFAULT '',
  blurb_ar text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  category_id text REFERENCES public.categories(id) ON DELETE SET NULL ON UPDATE CASCADE,
  name_en text NOT NULL,
  name_ar text NOT NULL DEFAULT '',
  summary_en text NOT NULL DEFAULT '',
  summary_ar text NOT NULL DEFAULT '',
  description_en text NOT NULL DEFAULT '',
  description_ar text NOT NULL DEFAULT '',
  price_egp numeric(10,2) CHECK (price_egp IS NULL OR price_egp >= 0),
  old_price_egp numeric(10,2) CHECK (old_price_egp IS NULL OR old_price_egp >= 0),
  in_stock boolean NOT NULL DEFAULT true,
  featured boolean NOT NULL DEFAULT false,
  specs_en text[] NOT NULL DEFAULT '{}',
  specs_ar text[] NOT NULL DEFAULT '{}',
  customization_en text[] NOT NULL DEFAULT '{}',
  customization_ar text[] NOT NULL DEFAULT '{}',
  options jsonb NOT NULL DEFAULT '[]'::jsonb,
  photos jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX products_category_id_idx ON public.products (category_id);

GRANT SELECT ON public.categories, public.products TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories, public.products TO authenticated;
GRANT ALL ON public.categories, public.products TO service_role;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read categories" ON public.categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can add categories" ON public.categories FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can edit categories" ON public.categories FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete categories" ON public.categories FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

CREATE POLICY "Anyone can read products" ON public.products FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can add products" ON public.products FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can edit products" ON public.products FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete products" ON public.products FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin')));

-- Product photo files
CREATE POLICY "Admins can view product image files" ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can upload product images" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can replace product images" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')))
  WITH CHECK (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete product images" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'product-images' AND (select public.has_role((select auth.uid()), 'admin')));

INSERT INTO public.categories (id, name_en, name_ar, blurb_en, blurb_ar, sort_order) VALUES
  ('nfc-menu', 'NFC Menu Stands', 'ستاندات منيو NFC', 'Table displays that open your menu with a single tap.', 'ستاندات للطاولة تفتح المنيو بلمسة واحدة.', 1),
  ('google-review', 'Google Review Stands', 'ستاندات تقييم جوجل', 'Make leaving a Google review as easy as tapping a phone.', 'اجعل تقييم نشاطك على جوجل بسهولة لمسة هاتف.', 2),
  ('social-media', 'Social Media NFC Stands', 'ستاندات NFC للسوشيال ميديا', 'Send customers straight to your profiles and apps.', 'وصّل عملاءك مباشرةً بحساباتك وتطبيقاتك.', 3),
  ('qr-wifi', 'QR & Wi-Fi Displays', 'ستاندات QR وواي فاي', 'Scan-or-tap displays for links, Wi-Fi access and more.', 'ستاندات بالمسح أو اللمس للروابط والواي فاي وغيرها.', 4),
  ('custom-3d', 'Custom 3D Designs', 'تصميمات 3D مخصصة', 'One-of-a-kind shapes designed around your brand.', 'أشكال فريدة مصمَّمة حول هوية علامتك.', 5);

INSERT INTO public.products (slug, category_id, name_en, name_ar, summary_en, summary_ar, description_en, description_ar, specs_en, specs_ar, customization_en, customization_ar, photos, featured, sort_order) VALUES
  ('nfc-app-display-stand', 'social-media', 'NFC App Display Stand', 'ستاند عرض التطبيقات NFC', 'A counter stand with your logo, app icons and a tap point for each link.', 'ستاند للكاونتر يحمل شعارك وأيقونات تطبيقاتك مع نقطة لمس لكل رابط.', 'A compact desktop stand that shares your links with a tap. Your logo sits on the upright sign, an icon tile shows which app each tap point opens, and every round NFC disc in the base can lead somewhere different: a social page, a digital menu, your website, reviews, contact details or an online payment.', 'ستاند مكتبي صغير يشارك روابطك بلمسة واحدة. شعارك يظهر على اللوحة العلوية، وكل أيقونة توضّح التطبيق الذي تفتحه نقطة اللمس، وكل قرص NFC في القاعدة يمكن أن يقود إلى وجهة مختلفة: صفحة تواصل اجتماعي، منيو رقمي، موقعك، التقييمات، بيانات التواصل أو الدفع الإلكتروني.', ARRAY['Upright sign for your business logo', 'Icon tiles that show where each tap leads', 'A separate NFC tap point for every link', 'Icons can be swapped to suit your channels', 'Compact size for counters, tables, events and trade fairs']::text[], ARRAY['لوحة علوية لشعار نشاطك', 'أيقونات توضّح وجهة كل لمسة', 'نقطة NFC مستقلة لكل رابط', 'يمكن تبديل الأيقونات لتناسب قنواتك', 'حجم صغير مناسب للكاونتر والطاولات والفعاليات والمعارض']::text[], ARRAY['Your business logo on the sign', 'Colors matched to your brand', 'Your choice of app icons', 'Each NFC tap point programmed to the link you choose']::text[], ARRAY['شعار نشاطك على اللوحة', 'ألوان متناسقة مع هويتك', 'الأيقونات التي تختارها', 'برمجة كل نقطة NFC على الرابط الذي تحدده']::text[], '[{"url":"/__l5e/assets-v1/b9d54d19-8382-4d76-8f8b-ec24a236c1d5/nfc-app-display-stand-1.webp","alt_en":"White arched NFC stand with a logo area, two app icon tiles and two NFC tap discs on a wooden counter","alt_ar":"ستاند NFC أبيض مقوّس بمساحة للشعار وأيقونتي تطبيقات وقرصي لمس على كاونتر خشبي"},{"url":"/__l5e/assets-v1/cf69d6d3-ccbc-490c-a058-4be752109cd5/nfc-app-display-stand-2.webp","alt_en":"The same NFC stand seen from further back on a restaurant counter","alt_ar":"الستاند نفسه من زاوية أبعد على كاونتر مطعم"}]'::jsonb, true, 1),
  ('google-review-3d-nfc-display', 'google-review', 'Google Review 3D NFC Display', 'ستاند تقييم جوجل ثلاثي الأبعاد NFC', 'A bold multicolor desktop display that opens your Google review page with a tap.', 'ستاند مكتبي جريء متعدد الألوان يفتح صفحة تقييمك على جوجل بلمسة.', 'A modern desktop display made to turn visits into Google reviews. The NFC tag is sealed inside the piece, so customers simply hold their phone near it and your review page opens. Printed in several colors as one solid display, it suits restaurants, shops, clinics, offices, beauty salons and reception desks.', 'ستاند مكتبي عصري مصمَّم ليحوّل الزيارات إلى تقييمات على جوجل. شريحة NFC مثبتة داخل القطعة، فيكفي أن يقرّب العميل هاتفه لتُفتح صفحة التقييم. مطبوع بعدة ألوان كقطعة واحدة متماسكة، ويناسب المطاعم والمحلات والعيادات والمكاتب وصالونات التجميل ومكاتب الاستقبال.', ARRAY['Multicolor 3D-printed display with five raised stars', 'NFC tag sealed inside the display, nothing to peel off', 'Stable desktop base with a professional presence', 'Arrives as one piece, ready to place on the counter']::text[], ARRAY['ستاند مطبوع 3D متعدد الألوان بخمس نجوم بارزة', 'شريحة NFC مثبتة داخل الستاند بلا أي ملصقات', 'قاعدة مكتبية ثابتة بمظهر احترافي', 'يصلك قطعة واحدة جاهزة للوضع على الكاونتر']::text[], ARRAY['Wording on the base in your language', 'Colors matched to your brand', 'NFC programmed to your Google review link', 'Optional business name on the base']::text[], ARRAY['عبارة القاعدة بلغتك', 'ألوان متناسقة مع هويتك', 'برمجة NFC على رابط تقييمك في جوجل', 'اسم نشاطك على القاعدة اختيارياً']::text[], '[{"url":"/__l5e/assets-v1/6d7f0352-245e-4374-85d7-ea86610bbd39/google-review-3d-nfc-display-1.webp","alt_en":"Multicolor ring-shaped Google review display with an NFC tap point and five stars on a black base","alt_ar":"ستاند تقييم جوجل دائري متعدد الألوان بنقطة لمس NFC وخمس نجوم على قاعدة سوداء"},{"url":"/__l5e/assets-v1/a7b9f13a-0fb4-41f9-993a-dd18b03d0726/google-review-3d-nfc-display-2.webp","alt_en":"The Google review display seen from the side on a wooden desk","alt_ar":"ستاند تقييم جوجل من الجانب على مكتب خشبي"}]'::jsonb, true, 2),
  ('restaurant-nfc-review-stand', 'google-review', 'Restaurant NFC Review Stand', 'ستاند تقييم NFC للمطاعم', 'A clean A6 tabletop sign that gets a review with one tap.', 'لوحة طاولة أنيقة بمقاس A6 تجلب التقييم بلمسة واحدة.', 'A clean, restaurant-sized tabletop stand that invites guests to leave a review with a single tap. The A6 sign is easy to read from across the table, the artwork sits flush with the surface for a smooth front, and the NFC tag is hidden behind the tap symbol.', 'ستاند طاولة أنيق بحجم مناسب للمطاعم يدعو الضيوف لترك تقييم بلمسة واحدة. لوحة A6 سهلة القراءة من الطرف الآخر للطاولة، والرسومات مستوية مع السطح لواجهة ناعمة، وشريحة NFC مخفية خلف رمز اللمس.', ARRAY['A6 sign, 105 × 150 mm, readable from across a table', 'Emblem, stars, tap symbol and text flush with the surface', 'NFC tag hidden behind the tap symbol', 'Sign and base join into one solid-looking piece', 'Two-color finish; white with purple shown']::text[], ARRAY['لوحة A6 بمقاس 105 × 150 مم، تُقرأ بسهولة عبر الطاولة', 'الشعار والنجوم ورمز اللمس والنص مستوية مع السطح', 'شريحة NFC مخفية خلف رمز اللمس', 'اللوحة والقاعدة تتصلان كقطعة واحدة متماسكة', 'تشطيب بلونين؛ المعروض أبيض مع بنفسجي']::text[], ARRAY['Your logo or an emblem that suits your venue', 'Two colors of your choice', 'Your own wording under the tap symbol', 'NFC programmed to your review link']::text[], ARRAY['شعارك أو رمز يناسب مكانك', 'لونان من اختيارك', 'عبارتك الخاصة تحت رمز اللمس', 'برمجة NFC على رابط التقييم']::text[], '[{"url":"/__l5e/assets-v1/d11f8fbd-a774-4d5d-8d85-253acc88786c/restaurant-nfc-review-stand-1.webp","alt_en":"White A6 review stand with a purple fork and knife emblem, five stars and a tap to review symbol","alt_ar":"ستاند تقييم أبيض بمقاس A6 برمز شوكة وسكين بنفسجي وخمس نجوم ورمز اللمس للتقييم"},{"url":"/__l5e/assets-v1/adfc1965-a3e3-4bfa-a62b-5163dd8e5fc9/restaurant-nfc-review-stand-2.webp","alt_en":"The review stand seen from the side, showing its base","alt_ar":"ستاند التقييم من الجانب مع إظهار القاعدة"},{"url":"/__l5e/assets-v1/c9b9e7eb-656c-4c64-ba26-12527cbe29dc/restaurant-nfc-review-stand-3.webp","alt_en":"The review stand with a fast food emblem instead of the fork and knife","alt_ar":"ستاند التقييم برمز وجبات سريعة بدلاً من الشوكة والسكين"}]'::jsonb, true, 3),
  ('nfc-menu-stand', 'nfc-menu', 'NFC Menu Stand', 'ستاند منيو NFC', 'A round tabletop stand that opens your digital menu with a tap.', 'ستاند طاولة دائري يفتح المنيو الرقمي بلمسة.', 'A practical tabletop menu stand designed for real hospitality use in restaurants, bars and cafés. Guests tap their phone on the stand and your digital menu opens, with no app required. The round face carries your logo above a clear tap prompt and sits on a stable base.', 'ستاند منيو عملي للطاولة مصمَّم للاستخدام اليومي في المطاعم والكافيهات. يلمس الضيف الستاند بهاتفه فيُفتح المنيو الرقمي دون الحاجة إلى أي تطبيق. الواجهة الدائرية تحمل شعارك فوق عبارة لمس واضحة وتستقر على قاعدة ثابتة.', ARRAY['Round face for your logo with a tap prompt', 'NFC tag housed inside the stand', 'Stable tabletop base', 'Front section can be removed and replaced', 'Black with gold details shown']::text[], ARRAY['واجهة دائرية لشعارك مع عبارة اللمس', 'شريحة NFC داخل الستاند', 'قاعدة ثابتة للطاولة', 'الجزء الأمامي قابل للفك والاستبدال', 'المعروض أسود بتفاصيل ذهبية']::text[], ARRAY['Your logo on the round face', 'Colors matched to your brand', 'Your own tap prompt wording', 'NFC programmed to your menu link']::text[], ARRAY['شعارك على الواجهة الدائرية', 'ألوان متناسقة مع هويتك', 'عبارة اللمس التي تختارها', 'برمجة NFC على رابط المنيو']::text[], '[{"url":"/__l5e/assets-v1/f1c868f8-c885-4f42-ae41-6c356bc67f36/nfc-menu-stand-1.webp","alt_en":"Round black menu stand with gold cocktail artwork, a logo area and a tap for menu prompt","alt_ar":"ستاند منيو دائري أسود برسمة ذهبية ومساحة للشعار وعبارة المس لفتح المنيو"},{"url":"/__l5e/assets-v1/f5ef890d-f125-40e3-88f8-e2a6a2405f8e/nfc-menu-stand-2.webp","alt_en":"The round face of the menu stand seen from above","alt_ar":"الواجهة الدائرية لستاند المنيو من أعلى"},{"url":"/__l5e/assets-v1/f5fc82a6-bb53-49bf-b172-ba704d3e78d0/nfc-menu-stand-3.webp","alt_en":"The back of the menu stand showing the covered NFC compartment","alt_ar":"ظهر ستاند المنيو ويظهر فيه غطاء حجرة NFC"}]'::jsonb, true, 4),
  ('customizable-nfc-qr-stand', 'qr-wifi', 'Customizable NFC QR Stand', 'ستاند NFC و QR قابل للتخصيص', 'An angled counter stand with a tap point and a raised QR code for any link.', 'ستاند كاونتر مائل بنقطة لمس وكود QR بارز لأي رابط.', 'A counter stand for any small business. Customers tap their phone on the hidden NFC point or scan the QR code and land wherever you choose: your review page, a payment link, your Instagram, your Wi-Fi or your menu. The QR code is raised in a second color as part of the plate, so there is no paper or sticker to wear off.', 'ستاند كاونتر يناسب أي نشاط صغير. يلمس العميل نقطة NFC المخفية بهاتفه أو يمسح كود QR ليصل إلى ما تختاره: صفحة التقييم، رابط الدفع، حسابك على إنستجرام، الواي فاي أو المنيو. كود QR بارز بلون ثانٍ كجزء من اللوحة نفسها، فلا ورق ولا ملصقات تتآكل مع الوقت.', ARRAY['Raised QR code in a second color, no paper or stickers', 'NFC tag hidden behind the plate', 'Face plate slides out, so it can be replaced when your link or offer changes', 'Layouts with NFC and QR, QR only or NFC only', 'Angled at 45° for easy tapping and scanning', 'Stand about 156 × 101 × 93 mm, plate about 150 × 118 mm']::text[], ARRAY['كود QR بارز بلون ثانٍ، بلا ورق أو ملصقات', 'شريحة NFC مخفية خلف اللوحة', 'اللوحة الأمامية تُسحب للخارج ويمكن استبدالها عند تغيّر الرابط أو العرض', 'تصميمات تجمع NFC و QR، أو QR فقط، أو NFC فقط', 'مائل بزاوية 45° لسهولة اللمس والمسح', 'الستاند نحو 156 × 101 × 93 مم، واللوحة نحو 150 × 118 مم']::text[], ARRAY['Your business name or logo on the plate', 'Your link: reviews, payment, social profile, Wi-Fi or menu', 'Your own wording, in your language', 'Plate and lettering colors of your choice']::text[], ARRAY['اسم نشاطك أو شعارك على اللوحة', 'رابطك: التقييمات، الدفع، حساب التواصل، الواي فاي أو المنيو', 'عبارتك الخاصة وبلغتك', 'ألوان اللوحة والكتابة من اختيارك']::text[], '[{"url":"/__l5e/assets-v1/1abfa5d9-a881-4c78-8abb-2a7d49765c13/customizable-nfc-qr-stand-1.webp","alt_en":"Angled grey counter stand with gold lettering, a tap symbol and five stars","alt_ar":"ستاند كاونتر رمادي مائل بكتابة ذهبية ورمز لمس وخمس نجوم"},{"url":"/__l5e/assets-v1/3cc6267f-aaec-4724-aa7a-39c95a5bf532/customizable-nfc-qr-stand-2.webp","alt_en":"White angled stand with a tap symbol on the left and a raised QR code on the right","alt_ar":"ستاند أبيض مائل برمز لمس على اليسار وكود QR بارز على اليمين"},{"url":"/__l5e/assets-v1/3a3cacf1-4708-4c5a-87ba-d464f24f0000/customizable-nfc-qr-stand-3.webp","alt_en":"Two small angled stands, one for Wi-Fi access and one for reviews, each with a QR code","alt_ar":"ستاندان صغيران مائلان، أحدهما للواي فاي والآخر للتقييمات، ولكل منهما كود QR"}]'::jsonb, false, 5),
  ('pizza-slice-nfc-menu-stand', 'nfc-menu', 'Pizza Slice NFC Menu Stand', 'ستاند منيو NFC بشكل قطعة بيتزا', 'A pizza-slice table stand with tap points for your menu and Wi-Fi.', 'ستاند طاولة على شكل قطعة بيتزا بنقطتي لمس للمنيو والواي فاي.', 'A table stand with character for restaurants, pizzerias and cafés. The multicolor pizza slice stands on a base that carries your name, and two NFC tags are hidden inside: one can open your digital menu and the other can connect guests to your Wi-Fi.', 'ستاند طاولة مميز للمطاعم ومحلات البيتزا والكافيهات. قطعة البيتزا متعددة الألوان تقف على قاعدة تحمل اسمك، وبداخلها شريحتا NFC مخفيتان: واحدة تفتح المنيو الرقمي والأخرى توصّل الضيوف بالواي فاي.', ARRAY['Multicolor 3D-printed pizza slice on a lettered base', 'Two hidden NFC tags, for example menu and Wi-Fi', 'Weighted base that stays put, indoors or on outdoor tables', 'Slice and base join into one sturdy piece']::text[], ARRAY['قطعة بيتزا مطبوعة 3D متعددة الألوان على قاعدة تحمل الكتابة', 'شريحتا NFC مخفيتان، للمنيو والواي فاي مثلاً', 'قاعدة ثقيلة تثبت في مكانها، في الداخل أو على الطاولات الخارجية', 'قطعة البيتزا والقاعدة تتصلان كقطعة واحدة متينة']::text[], ARRAY['Your restaurant name on the base', 'A table number, MENU or WI-FI label', 'Colors matched to your brand', 'Each NFC tag programmed to the link you choose']::text[], ARRAY['اسم مطعمك على القاعدة', 'رقم الطاولة أو عبارة MENU أو WI-FI', 'ألوان متناسقة مع هويتك', 'برمجة كل شريحة NFC على الرابط الذي تختاره']::text[], '[{"url":"/__l5e/assets-v1/48642524-5b12-4825-b122-1ca68a195e4f/pizza-slice-nfc-menu-stand-1.webp","alt_en":"Pizza slice shaped stand on a green base with space for a restaurant name, on a wooden table","alt_ar":"ستاند على شكل قطعة بيتزا فوق قاعدة خضراء بمساحة لاسم المطعم على طاولة خشبية"},{"url":"/__l5e/assets-v1/065456f8-a950-42ec-877f-cbea66bf48f4/pizza-slice-nfc-menu-stand-2.webp","alt_en":"The pizza slice stand seen from the side","alt_ar":"ستاند قطعة البيتزا من الجانب"}]'::jsonb, false, 6),
  ('luna-nfc-display-stand', 'custom-3d', 'Luna NFC Display Stand', 'ستاند لونا NFC', 'A sleek display with swappable tap icons, a logo spot and a card holder.', 'ستاند أنيق بأيقونات لمس قابلة للتبديل ومكان للشعار وحامل كروت.', 'Luna is a sleek, modern NFC display that presents your contact details, social profiles and payment links in one place. Each round icon holds its own NFC tag and can be swapped whenever your links change, and the stand also keeps your business cards within reach. It suits small businesses, craft fairs, markets and desk setups.', 'لونا ستاند NFC أنيق وعصري يعرض بيانات التواصل وحسابات السوشيال ميديا وروابط الدفع في مكان واحد. كل أيقونة دائرية تحمل شريحة NFC خاصة بها ويمكن تبديلها متى تغيّرت روابطك، والستاند يُبقي كروتك الشخصية في متناول اليد. يناسب الأنشطة الصغيرة والمعارض والأسواق والمكاتب.', ARRAY['Round icons, each with its own NFC tag', 'Icons lift out and can be swapped at any time', 'Wide choice of social and payment icons', 'Round spot for your business logo', 'Holder for your business cards', 'Free space for a QR code or your own text']::text[], ARRAY['أيقونات دائرية، لكل واحدة شريحة NFC خاصة', 'الأيقونات تُرفع وتُبدَّل في أي وقت', 'اختيارات واسعة من أيقونات السوشيال ميديا والدفع', 'مكان دائري لشعار نشاطك', 'حامل لكروتك الشخصية', 'مساحة حرة لكود QR أو لنص تختاره']::text[], ARRAY['Your business logo in the round frame', 'Two colors of your choice', 'Your choice of icons', 'Each icon programmed to the link you choose']::text[], ARRAY['شعار نشاطك في الإطار الدائري', 'لونان من اختيارك', 'الأيقونات التي تختارها', 'برمجة كل أيقونة على الرابط الذي تحدده']::text[], '[{"url":"/__l5e/assets-v1/a89713f8-7f9f-489c-8ee1-58e530431d74/luna-nfc-display-stand-1.webp","alt_en":"White and lilac Luna display stand with a round logo frame, a card holder and three round tap icons","alt_ar":"ستاند لونا أبيض وليلكي بإطار دائري للشعار وحامل كروت وثلاث أيقونات لمس دائرية"},{"url":"/__l5e/assets-v1/6a7b3099-c5b5-4de3-b680-642848a8aa64/luna-nfc-display-stand-2.webp","alt_en":"A set of round lilac tap icons for social and payment apps laid out beside the stand","alt_ar":"مجموعة أيقونات لمس ليلكية دائرية لتطبيقات السوشيال ميديا والدفع بجانب الستاند"}]'::jsonb, false, 7),
  ('3-in-1-social-media-nfc-stand', 'social-media', '3-in-1 Social Media NFC Stand', 'ستاند NFC للسوشيال ميديا 3 في 1', 'Three tap points for three of your social profiles on a single stand.', 'ثلاث نقاط لمس لثلاثة من حساباتك على ستاند واحد.', 'One stand, three destinations. A round plate carries your logo, three icon tiles show which profile each tap opens, and three NFC tags sit in the base below them. The example shown is set up for TikTok, Instagram and Facebook.', 'ستاند واحد وثلاث وجهات. لوحة دائرية تحمل شعارك، وثلاث أيقونات توضّح الحساب الذي تفتحه كل لمسة، وتحتها ثلاث شرائح NFC في القاعدة. النموذج المعروض مجهّز لتيك توك وإنستجرام وفيسبوك.', ARRAY['Round plate for your business logo', 'Three icon tiles with a tap point under each', 'Three NFC tags built into the base', 'Shown with TikTok, Instagram and Facebook']::text[], ARRAY['لوحة دائرية لشعار نشاطك', 'ثلاث أيقونات تحت كل منها نقطة لمس', 'ثلاث شرائح NFC مدمجة في القاعدة', 'المعروض مع تيك توك وإنستجرام وفيسبوك']::text[], ARRAY['Your business logo on the plate', 'Colors matched to your brand', 'Your choice of three profiles or links', 'Each tap point programmed separately']::text[], ARRAY['شعار نشاطك على اللوحة', 'ألوان متناسقة مع هويتك', 'ثلاثة حسابات أو روابط من اختيارك', 'برمجة كل نقطة لمس على حدة']::text[], '[{"url":"/__l5e/assets-v1/cc741b08-e757-4fc8-830f-6410873f8596/3-in-1-social-media-nfc-stand-1.webp","alt_en":"Grey round stand with a logo area above TikTok, Instagram and Facebook icon tiles and three NFC tap points","alt_ar":"ستاند دائري رمادي بمساحة للشعار فوق أيقونات تيك توك وإنستجرام وفيسبوك وثلاث نقاط لمس NFC"}]'::jsonb, false, 8);
