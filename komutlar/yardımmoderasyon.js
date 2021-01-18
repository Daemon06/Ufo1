const Discord = require('discord.js');

exports.run = function(client, message) {
const embed = new Discord.MessageEmbed()
.setColor('RANDOM')
.setTitle('» Ufo BOT Moderasyon Menüsü')
.setTimestamp()
.addField('» .ban', 'Etiketlediğiniz Kişiyi Banlar')
.addField('» .kick', 'Etiketlediğiniz Kişiyi Sunucudan Atar')
.addField('» .oylama','Oylama Başlatır')
.addField('» .rolver','Etiketlediğiniz Kişiye İstediğiniz Rolü Verir')
.addField('» .sil','İstediğiniz Kadar mesaj siler')
.addField('» .sunucubilgi','Sunucunun Bilgilerini Verir')
.addField('» .yavaşmod','Kanalda Yavaş mod ayarlarsınız')
.addField('» .yetkilerim','Yetkilerinizi Gösterir')
.addField('» .kilitle','İstediğiniz Kanalı Kilitler')
.addField('» .kilitaç','Kilitlediğiniz Kanalın Kilidini Açar')
.addField('» .kullanıcıbilgi','İstediğiniz Kullanıcının Bilgilerini Gösterir')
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
  name: 'moderasyon',
  description: 'Tüm komutları gösterir.',
  usage: 'moderasyon'
};