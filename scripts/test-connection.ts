// Database connection test script
// Run with: npx tsx scripts/test-connection.ts

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lbdgjjyqpcaskkrkhqsp.supabase.co';
const supabaseAnonKey = 'sb_publishable_O0roWupIAl11K4gsLqjcTw_zK7kORnR';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
    console.log('🔄 Testing Supabase connection...\n');

    try {
        // Test 1: Basic connection - try to query pets table
        console.log('1️⃣ Testing pets table...');
        const { data: pets, error: petsError } = await supabase
            .from('pets')
            .select('id, name, breed')
            .limit(5);

        if (petsError) {
            console.log('   ❌ Pets table error:', petsError.message);
            if (petsError.message.includes('does not exist')) {
                console.log('   ℹ️  Tables not created yet. Please run the migration scripts.');
            }
        } else {
            console.log(`   ✅ Pets table OK - Found ${pets?.length || 0} pets`);
            if (pets && pets.length > 0) {
                pets.forEach(pet => console.log(`      - ${pet.name} (${pet.breed})`));
            }
        }

        // Test 2: Check shelters table
        console.log('\n2️⃣ Testing shelters table...');
        const { data: shelters, error: sheltersError } = await supabase
            .from('shelters')
            .select('id, name')
            .limit(5);

        if (sheltersError) {
            console.log('   ❌ Shelters table error:', sheltersError.message);
        } else {
            console.log(`   ✅ Shelters table OK - Found ${shelters?.length || 0} shelters`);
            if (shelters && shelters.length > 0) {
                shelters.forEach(s => console.log(`      - ${s.name}`));
            }
        }

        // Test 3: Check favorites table
        console.log('\n3️⃣ Testing favorites table...');
        const { error: favoritesError } = await supabase
            .from('favorites')
            .select('id')
            .limit(1);

        if (favoritesError) {
            console.log('   ❌ Favorites table error:', favoritesError.message);
        } else {
            console.log('   ✅ Favorites table OK');
        }

        // Test 4: Check messages table
        console.log('\n4️⃣ Testing messages table...');
        const { error: messagesError } = await supabase
            .from('messages')
            .select('id')
            .limit(1);

        if (messagesError) {
            console.log('   ❌ Messages table error:', messagesError.message);
        } else {
            console.log('   ✅ Messages table OK');
        }

        // Summary
        console.log('\n' + '='.repeat(50));
        const hasErrors = petsError || sheltersError || favoritesError || messagesError;
        if (hasErrors) {
            console.log('⚠️  Some tables have errors. Please run the migration scripts:');
            console.log('   1. Open Supabase Dashboard → SQL Editor');
            console.log('   2. Run: supabase/migrations/001_initial_schema.sql');
            console.log('   3. Run: supabase/migrations/002_seed_data.sql');
        } else if ((pets?.length || 0) === 0) {
            console.log('✅ Connection successful! Tables exist but are empty.');
            console.log('   Run 002_seed_data.sql to add sample data.');
        } else {
            console.log('✅ Connection successful! Database is ready to use!');
        }

    } catch (error) {
        console.error('❌ Connection failed:', error);
    }
}

testConnection();
