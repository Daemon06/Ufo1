const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('» Ufo BOT Komut Sistemleri')
.setTimestamp()
.addField('» .kayıt-kanal', 'Kayıt Edilecek Kanalı Seçersin')
.addField('» .alınacak-rol', 'Kayıt Edilen Kişiden Alınacak Rol')
.addField('» .kayıtçırol', 'Kişileri Kayıt Edicek Rolü Ayarlarsın')
.addField('» .erkekrol', 'Erkek Rol Ayarlarsın')
.addField('» .kızrol', 'Kız Rol Ayarlarsın')
.addField('» .erkek', 'Erkek Üye Kayıt Edersin')
.addField('» .kız', 'Kız Üye Kaydedersin')
.addField('» .kayıtçı-ver', 'Kayıtçı Rolü Verirsin')
.setFooter('© 2021 Ufo Bot', client.user.avatarURL())
.setTimestamp()
.setThumbnail(client.user.avatarURL())
message.channel.send(embed)
};

exports.conf = {
  enabled: true,
  guildOnly: false, 
  aliases: [], 
  permLevel: 0 
};

exports.help = {
  name: 'kayıt-yardım',
  description: 'Tüm komutları gösterir.',
  usage: 'kayıt-yardım'
};