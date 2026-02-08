// Fetch all pets from database
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    'https://lbdgjjyqpcaskkrkhqsp.supabase.co',
    'sb_publishable_O0roWupIAl11K4gsLqjcTw_zK7kORnR'
);

async function fetchPets() {
    const { data, error } = await supabase
        .from('pets')
        .select('id, type, name, breed, age, distance, location, gender, status, is_new, created_at');

    if (error) {
        console.error('Error:', error);
        return;
    }

    console.log(`\n📋 Found ${data.length} pets in database:\n`);
    console.log('='.repeat(80));

    data.forEach((pet, i) => {
        console.log(`\n${i + 1}. ${pet.name}`);
        console.log(`   Type: ${pet.type} | Breed: ${pet.breed}`);
        console.log(`   Age: ${pet.age} | Gender: ${pet.gender}`);
        console.log(`   Location: ${pet.location} (${pet.distance})`);
        console.log(`   Status: ${pet.status} | New: ${pet.is_new ? 'Yes' : 'No'}`);
        console.log(`   ID: ${pet.id}`);
    });

    console.log('\n' + '='.repeat(80));
}

fetchPets();
