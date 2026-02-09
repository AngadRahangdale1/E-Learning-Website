const dns = require('dns');
const util = require('util');

const resolveSrv = util.promisify(dns.resolveSrv);

async function checkDNS() {
    const domain = '_mongodb._tcp.cluster0.3vsbz6i.mongodb.net';
    console.log(`Attempting to resolve SRV record for: ${domain}`);
    
    try {
        // Try with default resolver first
        console.log('--- Trying default system DNS ---');
        const addresses = await resolveSrv(domain);
        console.log('Success! Addresses:', addresses);
        return;
    } catch (err) {
        console.error('Default DNS failed:', err.message);
    }

    try {
        // Try with Google DNS
        console.log('\n--- Trying Google DNS (8.8.8.8) ---');
        dns.setServers(['8.8.8.8', '8.8.4.4']);
        const addresses = await resolveSrv(domain);
        console.log('Success! Found shards via Google DNS:');
        console.log(JSON.stringify(addresses, null, 2));
        
        console.log('\nConstructing Standard Connection String suggestion...');
        // Standard format: mongodb://user:pass@host1:port1,host2:port2,.../dbName?replicaSet=...&ssl=true&authSource=admin
        
        const hosts = addresses.map(a => `${a.name}:${a.port}`).join(',');
        console.log(`\nYour standard host list is:\n${hosts}`);
        console.log('\nYou can now replace your equivalent mongodb+srv:// URI with:');
        console.log(`mongodb://<user>:<password>@${hosts}/<dbname>?ssl=true&authSource=admin&replicaSet=atlas-<id>-shard-0`);
        
    } catch (err) {
        console.error('Google DNS also failed:', err.message);
    }
}

checkDNS();
