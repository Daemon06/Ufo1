const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('» Ufo BOT Komut Sistemleri')
.setTimestamp()
.addField('» .moderasyon', 'Moderasyon menüsünü açar')
.addField('» .guard', 'Guard Menüsünü açar')
.addField('» .kayıt-yardım', 'Kayıt Menüsünü açar')
.addField('» .eğlence-yardım', 'Eğlence Menüsünü açar')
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
  name: 'yardım',
  description: 'Tüm komutları gösterir.',
  usage: 'yardım'
};