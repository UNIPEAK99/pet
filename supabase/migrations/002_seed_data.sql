-- Seed data for Paws & Homes
-- Run this AFTER 001_initial_schema.sql

-- Insert shelters first
INSERT INTO shelters (id, name, address, map_image, is_open) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Sunnybrook Shelter', '123 Sunshine Lane, Austin, TX', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBET2CH6ypLdGCF2Y_XHB-AqMjk2oemu1-JZzLswtj9QAAzXljXqXXI3lIsu1Vrvzyq49QhMCsOQCP9Qho9J5PXFImsfpict-pPg0TVLZq90wrvK_8ffgMQGoLvw4bU2sfb3KosPfWYSlyv1xzardQd1Cto2MwvxXziItGNY2ANXYKQG2NsMjqyyf6iJ1VKSsbWWZIz1ycCPNTHLOYCWIeFyPlf0cZBYql-LwKA-a-_Tw0x1x3bayYvJniW7MB2Gvbj8h428ls8ktI', true),
  ('22222222-2222-2222-2222-222222222222', 'North Star Animal Rescue', '88 Polar Bear Rd, Austin, TX', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBET2CH6ypLdGCF2Y_XHB-AqMjk2oemu1-JZzLswtj9QAAzXljXqXXI3lIsu1Vrvzyq49QhMCsOQCP9Qho9J5PXFImsfpict-pPg0TVLZq90wrvK_8ffgMQGoLvw4bU2sfb3KosPfWYSlyv1xzardQd1Cto2MwvxXziItGNY2ANXYKQG2NsMjqyyf6iJ1VKSsbWWZIz1ycCPNTHLOYCWIeFyPlf0cZBYql-LwKA-a-_Tw0x1x3bayYvJniW7MB2Gvbj8h428ls8ktI', true),
  ('33333333-3333-3333-3333-333333333333', 'Paws & Hearts Rescue', '123 Shelter Lane, Los Angeles, CA', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBET2CH6ypLdGCF2Y_XHB-AqMjk2oemu1-JZzLswtj9QAAzXljXqXXI3lIsu1Vrvzyq49QhMCsOQCP9Qho9J5PXFImsfpict-pPg0TVLZq90wrvK_8ffgMQGoLvw4bU2sfb3KosPfWYSlyv1xzardQd1Cto2MwvxXziItGNY2ANXYKQG2NsMjqyyf6iJ1VKSsbWWZIz1ycCPNTHLOYCWIeFyPlf0cZBYql-LwKA-a-_Tw0x1x3bayYvJniW7MB2Gvbj8h428ls8ktI', true),
  ('44444444-4444-4444-4444-444444444444', 'Paws & Claws Rescue', 'Unknown Location', null, true),
  ('55555555-5555-5555-5555-555555555555', 'Evergreen Feline Sanctuary', '42 Forest Dr', null, true),
  ('66666666-6666-6666-6666-666666666666', 'Happy Tails Haven', 'Unknown Location', null, true);

-- Insert pets
INSERT INTO pets (id, type, name, breed, age, distance, location, gender, weight, color, images, description, tags, shelter_id, status, is_new) VALUES
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Dog', 'Copper', 'Golden Retriever', '3 months', '2 miles away', 'Sunnybrook Shelter', 'Male', '12 lbs', 'Golden', 
   ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuACbF5Mt_Gmdip2broYezc8rtBlUG6xVul-ejILEVevScMPCzj0CjGwXjvNvl4Ge2t2eY4ST9PeoyyTMbdOFtHsexj9ugwe_6ju5HH00SwdcN8DxCD9dOgdnCG6dTm3wGSl9lYilanSPvnAv33us6tpuIIY001f9IJY8NcbNabXsUEDV69r4e42uu8yAIDLct6N0h3xa5QDDaSOUuL0RHxuWWCaZirVDE5PnWjGJDSqLalp8LwkCERfHxgVaJa6UVamTCNJDtf3yKA'],
   'Copper is a playful puppy who loves to chase butterflies and cuddle.',
   '[{"icon": "sentiment_satisfied", "label": "Friendly"}, {"icon": "sports_baseball", "label": "Playful"}, {"icon": "vaccines", "label": "Vaccinated"}]',
   '11111111-1111-1111-1111-111111111111', 'Available', true),
   
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Dog', 'Luna', 'Husky', '2 years', '1.2 miles away', 'North Star Animal Rescue', 'Female', '45 lbs', 'Black & White',
   ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuBU55WEMYrC_ubV0TCxxl4UvnH-xAT6jkygnD2ZcOiYUhmg1pvKHQkZA46rPbTeW4pZaRYTn2AI1yuNJeAoTdCWRLzk_YFM8mpxr2UYh-2sabEIhN3mlYqZ1KZeP4Dj51nVmJJCvrEiGlU3ZkSS26Ik_CwvPSVPAPVsFVpxpKOYlvioxRwBfOpmxGiX-gZDpFmGWclX_SKJqZuNIR9DTJ_KYZMmt_tiMOabQiJLKCCRqn9m9r50eCLr4PO7pIwCfw5j87HZaCVyXk4'],
   'Luna is an energetic Husky who loves long runs.',
   '[{"icon": "bolt", "label": "Energetic"}, {"icon": "group", "label": "Social"}]',
   '22222222-2222-2222-2222-222222222222', 'Available', false),

  ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Dog', 'Buddy', 'Golden Retriever', '2 years', '2.4 miles away', 'Paws & Hearts Rescue', 'Male', '65 lbs', 'Golden',
   ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuDDPdGYeS-hMbGrq2xqUIAtH7hL1bFiykJ3kw4khlBNxX0oqp1C56lg3kIvVaDAE3o-0BSZ7TvlfKQSFb9sYMIdTJhnHrvGRIhK6_CO_MsADhPj05TvuV8WgBJyAb6IdCWoZVWYytStUXUt_IlsgjwrLWeZbRixkrrK-skSXiXEAElQnUkYaJ_jpZLPobDFtJGWtj50ENodYZGhuZ5BysTf8lFBLBA94PxkLnOqU_RxzE9hfGCBWS1HaTFml3YdQecj0o7oRtUtgjQ'],
   'Buddy is a gentle soul who loves belly rubs.',
   '[{"icon": "sentiment_satisfied", "label": "Friendly"}, {"icon": "vaccines", "label": "Vaccinated"}, {"icon": "check_circle", "label": "Neutered"}]',
   '33333333-3333-3333-3333-333333333333', 'Available', false),

  ('dddddddd-dddd-dddd-dddd-dddddddddddd', 'Cat', 'Cooper', 'Domestic Shorthair', '6 months', '0.8 mi', 'Paws & Claws Rescue', 'Male', '6 lbs', 'Black & White',
   ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuB15M1iKLqA_-zUraq4sgFVHooY8-Sc12fxZMFgPg7UH0EEnDTyxOpd1t6-xveaG4FqE4RNSu04YIxYgR2g8TR7Ml_xE5OCjhe2uTnsOkP7CrHvGlAxCoUSaZaLTmdW3FrfMhDhefN81_0rTotE7SFQN1g2sISVuQMtDcxwymRhSxRSRa2wPvHZ5MKsfxfkHzyWvtdmdrauRI7GVes_SCHWCzwGyddIRkpTRzZE_EH-A8apd4WisYHd40GjH5S-ENzOFvqc9Koru1c'],
   'Curious and playful kitten.',
   '[]',
   '44444444-4444-4444-4444-444444444444', 'In Process', true),

  ('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'Cat', 'Mittens', 'Calico', '1 year', '1.5 mi', 'Evergreen Feline Sanctuary', 'Female', '8 lbs', 'Calico',
   ARRAY['https://images.unsplash.com/photo-1513245543132-31f507417b26?q=80&w=2835&auto=format&fit=crop'],
   'Mittens is a sweet lady who loves naps in the sun.',
   '[{"icon": "wb_sunny", "label": "Chill"}]',
   '55555555-5555-5555-5555-555555555555', 'Available', false),

  ('ffffffff-ffff-ffff-ffff-ffffffffffff', 'Cat', 'Simba', 'Ginger Tabby', '3 years', '2.8 mi', 'Sunnybrook Shelter', 'Male', '12 lbs', 'Orange',
   ARRAY['https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=2333&auto=format&fit=crop'],
   'Simba is the king of the house and loves attention.',
   '[{"icon": "crown", "label": "Royal"}]',
   '11111111-1111-1111-1111-111111111111', 'Available', false),

  ('11111111-2222-3333-4444-555555555555', 'Dog', 'Max', 'Beagle', '4 years', '2.4 mi', 'Sunnybrook Shelter', 'Male', '25 lbs', 'Tri-color',
   ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuA-HI0JK0r2RKcCetNMinldny7r3Q3snquQNeYJLx2C2EIz4n6PNm1Et2lQfNdOeRndBadZwCUSJplUPIeYy__D1DVdsGWzWU_y4U4OMl3kgz7l4lOCCyWjCMkgTBeeJ23ByRM1GKPZur5Kk3tc6ES4e6OQIO-eIhWKEW75Iy7L4oPU9PWv7HH2NgXP5l1VCnXMIFWfCfdTV2fpZ_Hzi_F8tFCC_wWokUHblqAmQQcGLgIuvUe4-HVn-M96aqrEVQuJ1g0o_VP4JXs'],
   'A happy beagle.',
   '[]',
   '11111111-1111-1111-1111-111111111111', 'Available', false),

  ('22222222-3333-4444-5555-666666666666', 'Dog', 'Bella & Daisy', 'Bichon Frise', '1 year', '5.1 mi', 'Happy Tails Haven', 'Female', '10 lbs', 'White',
   ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuCoR8xRKGW1wwVBnJLaXLU4ht3Z2-5YsmX115dZOnZInvacDDqGhji865WUBCN4LvpwCQ4VETDL0CK4215crmx0XOxhlNieRus3A2dHh4VWvIR_F_Pov6-OictdYVr_cvzoyzP-NMjt45HWLVkP6FD9hgtQqccbGEIEotEf-vvOJhiDCbVL0JBtI9CG0YS56pwqU3_rssjCwVpLgRhZe73o7437BkHTJBUUS81wcBhT6i8MSz5qNH_f4pB74a79GDYrRCIVFbV3jug'],
   'Double trouble!',
   '[]',
   '66666666-6666-6666-6666-666666666666', 'Adopted', false),

  ('33333333-4444-5555-6666-777777777777', 'Dog', 'Oliver', 'Corgi', '3 years', '2.4 mi', 'Sunnybrook Shelter', 'Male', '28 lbs', 'Tan',
   ARRAY['https://lh3.googleusercontent.com/aida-public/AB6AXuC6ehHbwPUJ22D8hN7jRAN4xkcPapIgFLL3ZW5bf8IvyfgAErALXNw_32RzMXmBFeX294bL-F8pTJIOrLoz3FlTFC40YuNLKf5qzDUwV4wtsQjzGSHycpPeEIul6XReGbMIYNIz1hXs34vaKjpUd-1-5ZI47zlpCjsmxkKjX1uO11XM7_SnBXCpN0pRvo2LTg3u5hus1ilTFGLE3JDe3D09J89eaDcx7AL0FOKq8lqCDmQJ236tgDd4ft3OpZ-lziiHq1WtEey_40Q'],
   'Coolest dog on the block.',
   '[]',
   '11111111-1111-1111-1111-111111111111', 'Available', false);
