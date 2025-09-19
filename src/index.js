// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.js";

// {
//     id: number,
//     name: string,
//     username: string,
//     email: string,
//     address: {
//       street: string,
//       suite: string,
//       city: string,
//       zipcode: string,
//       geo: {
//         lat: string,
//         lng: string
//       }
//     },
//     phone: string,
//     website: string,
//     company: {
//       name: string,
//       catchPhrase: string,
//       bs: string
//     }
// }

// async function getUserData(id) {
// 	const result = {};
// 	const dbs = {
// 		db1: db1,
// 		db2: db2,
// 		db3: db3
// 	};

// 	const centralResult = await central(id);
// 	const dbResult = await dbs[centralResult](id);
// 	const vaultResult = await vault(id);

// 	result.id = id;
// 	result.name = vaultResult.name;
// 	result.username = dbResult.username;
// 	result.email = vaultResult.email;
// 	result.address = vaultResult.address;
// 	result.phone = vaultResult.phone;
// 	result.website = dbResult.website;
// 	result.company = dbResult.company;

// 	return result;
// }

function getUserData(id) {
	const result = {};
	const dbs = {
		db1: db1,
		db2: db2,
		db3: db3
	};

	result.id = id;
	const centralPromise = central(id).then((centralResult) => {
		dbs[centralResult](id).then((dbResult) => {
			result.username = dbResult.username;
			result.website = dbResult.website;
			result.company = dbResult.company;
		});
	}).catch((error) => {
		console.log(error);
	});

	const vaultPromise = vault(id).then((vaultResult) => {
		result.name = vaultResult.name;
		result.email = vaultResult.email;
		result.address = vaultResult.address;
		result.phone = vaultResult.phone;
	}).catch((error) => {
		console.log(error);
	});

	Promise.all([centralPromise, vaultPromise]);
	
	const promise = Promise.resolve(result)
	return promise;
}

// Valid numbers
for (let i = 1; i <= 10; i++){
	console.log(getUserData(i));
}

// Invalid numbers
console.log(getUserData(-1));
console.log(getUserData(11));

// Boolean, string
console.log(getUserData(true));
console.log(getUserData("hello"));